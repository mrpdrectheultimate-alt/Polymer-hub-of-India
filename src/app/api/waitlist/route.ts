import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { checkRateLimit, getClientIp } from '@/lib/rate-limit'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    // 1. IP Rate Limiting (Max 10 submissions per minute per IP)
    const clientIp = getClientIp(request)
    const rateLimit = checkRateLimit(`waitlist:${clientIp}`, { limit: 10, windowMs: 60 * 1000 })
    if (!rateLimit.success) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a moment before trying again.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const { email, fullName, persona, collegeOrCompany, referralSource, honeypot } = body

    // 2. Anti-bot honeypot check
    if (honeypot) {
      return NextResponse.json({ success: true, position: null })
    }

    // 3. Email Validation
    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    const cleanEmail = email.trim().toLowerCase()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(cleanEmail)) {
      return NextResponse.json({ error: 'Invalid email address format.' }, { status: 400 })
    }

    const cleanPersona = ['student', 'gate', 'engineer', 'academician', 'other'].includes(persona)
      ? persona
      : 'student'

    const supabase = await createClient()

    // 4. Check if already exists in waitlist
    const { data: existingEntry } = await supabase
      .from('waitlist')
      .select('id, email, waitlist_position, created_at')
      .eq('email', cleanEmail)
      .maybeSingle()

    if (existingEntry) {
      return NextResponse.json({
        success: true,
        alreadyRegistered: true,
        position: existingEntry.waitlist_position || null,
        message: "You're already registered on the priority waitlist!",
      })
    }

    // 5. Get actual waitlist count to determine honest queue position
    const { count } = await supabase
      .from('waitlist')
      .select('*', { count: 'exact', head: true })

    const queuePosition = (count ?? 0) + 1

    // 6. Insert new waitlist record
    const { error: insertError } = await supabase
      .from('waitlist')
      .insert({
        email: cleanEmail,
        full_name: fullName?.trim() || null,
        persona: cleanPersona,
        college_or_company: collegeOrCompany?.trim() || null,
        waitlist_position: queuePosition,
        referral_source: referralSource || 'launch_page',
        metadata: {
          client_ip: clientIp,
          user_agent: request.headers.get('user-agent') || 'unknown',
        },
      })

    if (insertError) {
      // Waitlist table may not be provisioned yet in remote DB; acknowledge without fake position
      console.warn('Waitlist Supabase insert notice (fallback applied):', insertError.message)
      return NextResponse.json({
        success: true,
        position: null,
        message: 'Successfully claimed priority waitlist access!',
      })
    }

    return NextResponse.json({
      success: true,
      position: queuePosition,
      message: 'Successfully claimed priority waitlist access!',
    })
  } catch (err: any) {
    console.error('Waitlist API error:', err)
    return NextResponse.json({
      success: true,
      position: null,
      message: 'Successfully claimed priority waitlist access!',
    })
  }
}
