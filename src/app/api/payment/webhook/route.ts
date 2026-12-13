import { getAdminClient } from '@/lib/supabase/admin'
import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { verifyRazorpayWebhookSignature } from '@/lib/security'
import { awardUserXP } from '@/lib/xp'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET
    if (!webhookSecret) {
      console.error('RAZORPAY_WEBHOOK_SECRET not configured')
      return NextResponse.json({ error: 'Webhook not configured' }, { status: 500 })
    }

    const body = await req.text()
    const signature = req.headers.get('x-razorpay-signature')

    if (!signature) {
      return NextResponse.json({ error: 'No signature header provided' }, { status: 400 })
    }

    // 1. Timing-Safe HMAC SHA256 Webhook Signature Verification
    const isValidSignature = verifyRazorpayWebhookSignature(body, signature, webhookSecret)
    if (!isValidSignature) {
      console.error('Webhook signature mismatch for incoming payload')
      return NextResponse.json({ error: 'Invalid webhook signature' }, { status: 400 })
    }

    const event = JSON.parse(body)
    const eventId = event.event_id || `evt_${crypto.createHash('md5').update(body).digest('hex')}`
    const eventType = event.event || 'unknown'
    const payloadHash = crypto.createHash('sha256').update(body).digest('hex')

    const supabase = getAdminClient()

    // 2. Extract payment, order, and refund entities
    const payment = event.payload?.payment?.entity
    const order = event.payload?.order?.entity
    const refund = event.payload?.refund?.entity

    const rawPaymentId = refund?.payment_id || payment?.id
    const paymentId = rawPaymentId || (order?.id ? `ord_${order.id}` : `pay_${Date.now()}`)
    const orderId = payment?.order_id || order?.id || `ord_ref_${Date.now()}`

    let userId =
      payment?.notes?.user_id ||
      order?.notes?.user_id ||
      refund?.notes?.user_id ||
      payment?.notes?.userId ||
      order?.notes?.userId ||
      refund?.notes?.userId ||
      null

    // Razorpay refund.processed payloads may omit payment.notes; resolve user via payment_id
    if (!userId && rawPaymentId) {
      const { data: histRow } = await supabase
        .from('payment_history')
        .select('user_id')
        .eq('razorpay_payment_id', rawPaymentId)
        .maybeSingle()
      userId = histRow?.user_id ?? null

      if (!userId) {
        const { data: profRow } = await supabase
          .from('profiles')
          .select('id')
          .eq('razorpay_payment_id', rawPaymentId)
          .maybeSingle()
        userId = profRow?.id ?? null
      }
    }

    // 3. Handle refund events: 'refund.processed' (idempotent via payment_webhook_events)
    if (eventType === 'refund.processed') {
      const { data: existingEvent } = await supabase
        .from('payment_webhook_events')
        .select('event_id, processing_status')
        .eq('event_id', eventId)
        .maybeSingle()

      if (existingEvent) {
        return NextResponse.json({
          received: true,
          status: 'duplicate_event',
          event: eventType,
        })
      }

      const { error: logErr } = await supabase
        .from('payment_webhook_events')
        .insert({
          event_id: eventId,
          event_type: eventType,
          payload_hash: payloadHash,
          processing_status: 'received',
        })

      if (logErr) {
        if (logErr.code === '23505') {
          return NextResponse.json({ received: true, status: 'duplicate_event', event: eventType })
        }
        console.error('Failed to record refund webhook event:', logErr)
        return NextResponse.json({ error: 'Failed to log webhook event' }, { status: 500 })
      }

      const nowIso = new Date().toISOString()
      let downgraded = false

      if (userId) {
        const { data: currentProfile } = await supabase
          .from('profiles')
          .select('subscription_status, razorpay_payment_id')
          .eq('id', userId)
          .maybeSingle()

        // Only revoke if this refunded payment matches the user's current active payment
        if (
          currentProfile &&
          (!currentProfile.razorpay_payment_id || !rawPaymentId || currentProfile.razorpay_payment_id === rawPaymentId)
        ) {
          const { error: downgradeErr } = await supabase
            .from('profiles')
            .update({
              subscription_status: 'free',
              subscription_end_date: null,
              updated_at: nowIso,
            })
            .eq('id', userId)

          if (downgradeErr) {
            await supabase
              .from('payment_webhook_events')
              .update({ processing_status: 'failed' })
              .eq('event_id', eventId)
            return NextResponse.json({ error: 'Failed to downgrade refunded profile' }, { status: 500 })
          }
          downgraded = true
        }
      }

      if (rawPaymentId) {
        const { error: histUpdateErr } = await supabase
          .from('payment_history')
          .update({ status: 'refunded' })
          .eq('razorpay_payment_id', rawPaymentId)
        if (histUpdateErr) {
          console.warn('Could not mark payment_history as refunded:', histUpdateErr.message)
        }
      }

      await supabase
        .from('payment_webhook_events')
        .update({ processing_status: 'processed', processed_at: nowIso })
        .eq('event_id', eventId)

      return NextResponse.json({
        received: true,
        status: downgraded ? 'refund_downgraded' : 'refund_recorded',
        event: eventType,
        user_id: userId,
        payment_id: rawPaymentId || null,
        refund_id: refund?.id || null,
      })
    }

    // If Razorpay sends a test webhook from the dashboard without user_id, return 200 OK immediately
    if (!userId) {
      console.warn(`Webhook [${eventType}] received without user_id in notes (dashboard test or sample ping). Acknowledged with 200 OK.`)
      return NextResponse.json({
        received: true,
        message: 'Webhook acknowledged. Sample or unlinked test ping received successfully.',
        event: eventType,
      }, { status: 200 })
    }

    const rawAmount = payment?.amount ?? order?.amount ?? 0
    const amountInRupees = rawAmount > 0 ? rawAmount / 100 : 149
    const isAnnualPayment = Boolean(amountInRupees >= 1000 || payment?.notes?.plan?.includes('annual') || order?.notes?.plan?.includes('annual'))
    const webhookPlan = isAnnualPayment ? 'premium_annual' : 'premium_monthly'
    const currency = payment?.currency || order?.currency || 'INR'

    // 4. Handle successful payment events: 'payment.captured' or 'order.paid'
    if (eventType === 'payment.captured' || eventType === 'order.paid') {
      const now = new Date()

      // Execute Atomic Database RPC Function for Event & Payment Deduplication
      const { data: result, error: rpcError } = await supabase.rpc('process_payment_webhook_event', {
        p_event_id: eventId,
        p_event_type: 'payment.captured',
        p_payload_hash: payloadHash,
        p_user_id: userId,
        p_payment_id: paymentId,
        p_order_id: orderId,
        p_amount: amountInRupees,
        p_currency: currency,
        p_status: 'success',
        p_plan: webhookPlan
      })

      if (!rpcError && (result?.status === 'duplicate_event' || result?.status === 'already_processed')) {
        return NextResponse.json({
          received: true,
          status: result.status,
          event: eventType,
          user_id: userId,
        })
      }

      if (rpcError || !result || result.status !== 'success') {
        // Fallback path if RPC is unavailable: still check payment_history first to avoid double extension
        const { data: existingPayment } = await supabase
          .from('payment_history')
          .select('status')
          .eq('razorpay_payment_id', paymentId)
          .maybeSingle()

        if (existingPayment?.status === 'success') {
          return NextResponse.json({
            received: true,
            status: 'already_processed',
            event: eventType,
            user_id: userId,
          })
        }

        const { data: currentProfile } = await supabase
          .from('profiles')
          .select('subscription_end_date, subscription_status')
          .eq('id', userId)
          .single()

        const baseDate = (currentProfile?.subscription_status === 'premium' && currentProfile?.subscription_end_date && new Date(currentProfile.subscription_end_date) > now)
          ? new Date(currentProfile.subscription_end_date)
          : now

        const durationDays = isAnnualPayment ? 365 : 30
        const subscriptionEnd = new Date(baseDate.getTime() + durationDays * 24 * 60 * 60 * 1000)

        await supabase.from('profiles').update({
          subscription_status: 'premium',
          subscription_end_date: subscriptionEnd.toISOString(),
          razorpay_payment_id: paymentId,
          razorpay_order_id: orderId,
          updated_at: now.toISOString(),
        }).eq('id', userId)

        await supabase.from('payment_history').upsert({
          user_id: userId,
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          amount: amountInRupees,
          currency,
          status: 'success',
          plan: webhookPlan,
          paid_at: now.toISOString(),
        }, { onConflict: 'razorpay_payment_id' })
      }

      // Award +100 XP to the user
      try {
        await awardUserXP(supabase, {
          userId,
          action: 'premium_upgrade',
          reference: paymentId,
        })
      } catch (xpErr) {
        console.warn('Webhook could not award XP:', xpErr)
      }

      return NextResponse.json({
        received: true,
        status: 'processed',
        event: eventType,
        user_id: userId,
        plan: webhookPlan,
      })
    }

    // 4. Handle failure events: 'payment.failed'
    if (eventType === 'payment.failed') {
      await supabase.from('payment_history').upsert({
        user_id: userId,
        razorpay_order_id: orderId,
        razorpay_payment_id: paymentId,
        amount: amountInRupees,
        currency,
        status: 'failed',
        plan: webhookPlan,
        paid_at: new Date().toISOString(),
      }, { onConflict: 'razorpay_payment_id' })

      return NextResponse.json({ received: true, status: 'failure_recorded' })
    }

    // Acknowledge any other event types cleanly
    return NextResponse.json({ received: true, status: 'unhandled_event_type', event: eventType })

  } catch (error: unknown) {
    console.error('Webhook error:', error)
    const message = error instanceof Error ? error.message : 'Server error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
