import { NextRequest, NextResponse } from 'next/server'
import {
  ALL_VERIFIED_INDUSTRY_EVENTS,
  IndustryEvent,
  partitionIndustryEvents,
} from '@/lib/industry_events_data'
import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import { getAdminClient } from '@/lib/supabase/admin'
import { isUserAdmin } from '@/lib/admin'

type DBIndustryEventRow = {
  id: string
  title: string
  short_title: string
  slug: string
  start_date: string
  end_date: string
  date_display: string
  month_year_badge: string
  city: string
  state: string
  venue: string
  focus: string
  focus_tags?: string[]
  organizer: string
  source_name: string
  source_url: string
  last_verified: string
  event_type: IndustryEvent['eventType']
  priority_badge?: IndustryEvent['priorityBadge']
  is_anchor_event?: boolean
  is_active?: boolean
  ideal_for?: string[]
  what_to_see?: { step: string; title: string; desc: string }[]
  student_mode?: IndustryEvent['studentMode']
}

function mapDbRowToEvent(row: DBIndustryEventRow, base?: IndustryEvent): IndustryEvent {
  return {
    id: row.id,
    title: row.title || base?.title || '',
    shortTitle: row.short_title || base?.shortTitle || row.title || '',
    slug: row.slug || base?.slug || row.id,
    startDate: row.start_date || base?.startDate || '',
    endDate: row.end_date || base?.endDate || '',
    dateDisplay: row.date_display || base?.dateDisplay || '',
    monthYearBadge: row.month_year_badge || base?.monthYearBadge || '',
    city: row.city || base?.city || '',
    state: row.state || base?.state || 'India',
    venue: row.venue || base?.venue || '',
    focus: row.focus || base?.focus || '',
    focusTags:
      Array.isArray(row.focus_tags) && row.focus_tags.length > 0
        ? row.focus_tags
        : base?.focusTags || [],
    organizer: row.organizer || base?.organizer || '',
    sourceName: row.source_name || base?.sourceName || '',
    sourceUrl: row.source_url || base?.sourceUrl || 'https://polymerhubofindia.com',
    lastVerified: row.last_verified || base?.lastVerified || '',
    eventType: row.event_type || base?.eventType || 'Exhibition & Expo',
    priorityBadge: row.priority_badge || base?.priorityBadge || 'P1 Regional',
    isAnchorEvent:
      typeof row.is_anchor_event === 'boolean'
        ? row.is_anchor_event
        : base?.isAnchorEvent || false,
    idealFor:
      Array.isArray(row.ideal_for) && row.ideal_for.length > 0
        ? row.ideal_for
        : base?.idealFor || ['Polymer Engineers & Industry Delegates'],
    whatToSee:
      Array.isArray(row.what_to_see) && row.what_to_see.length > 0
        ? row.what_to_see
        : base?.whatToSee || [
            { step: '01', title: 'Exhibition Highlights', desc: row.focus || base?.focus || 'Key industry exhibits' },
          ],
    studentMode:
      row.student_mode && row.student_mode.advice
        ? row.student_mode
        : base?.studentMode || {
            advice: 'Attend with professional CV and student credentials.',
            keyPavilions: ['Main Machinery & Materials Hall'],
            networkingTip: 'Engage directly with stall engineers on product specifications.',
          },
  }
}

async function getMergedEvents(): Promise<IndustryEvent[]> {
  const baseById = new Map(ALL_VERIFIED_INDUSTRY_EVENTS.map((ev) => [ev.id, ev]))

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('industry_events')
      .select('*')
      .order('start_date', { ascending: true })

    if (error || !data || data.length === 0) {
      return ALL_VERIFIED_INDUSTRY_EVENTS
    }

    const dbRows = data as DBIndustryEventRow[]
    const inactiveIds = new Set(dbRows.filter((r) => r.is_active === false).map((r) => r.id))
    const dbById = new Map(dbRows.map((r) => [r.id, r]))

    const merged: IndustryEvent[] = []
    for (const baseEv of ALL_VERIFIED_INDUSTRY_EVENTS) {
      if (inactiveIds.has(baseEv.id)) continue
      const dbOverride = dbById.get(baseEv.id)
      merged.push(dbOverride ? mapDbRowToEvent(dbOverride, baseEv) : baseEv)
    }

    for (const row of dbRows) {
      if (row.is_active === false) continue
      if (!baseById.has(row.id)) {
        merged.push(mapDbRowToEvent(row))
      }
    }

    return merged
  } catch {
    return ALL_VERIFIED_INDUSTRY_EVENTS
  }
}

async function requireAdmin() {
  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return false

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  return isUserAdmin(user, profile)
}

// GET /api/community/industry-events — Retrieve all industry exhibitions
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const asOfParam = searchParams.get('asOf')
    const asOfDate = asOfParam ? new Date(asOfParam) : new Date()

    const allEvents = await getMergedEvents()
    const { live, upcoming, concluded } = partitionIndustryEvents(allEvents, asOfDate)

    return NextResponse.json({
      success: true,
      events: allEvents,
      partitioned: {
        upcoming,
        concluded,
        live,
      },
      stats: {
        total: allEvents.length,
        upcoming: upcoming.length,
        concluded: concluded.length,
        live: live.length,
      },
      source: 'authoritative_registry',
      asOfDate: asOfDate.toISOString().slice(0, 10),
    })
  } catch (err) {
    console.error('Failed to get industry events:', err)
    return NextResponse.json({ error: 'Failed to retrieve industry events' }, { status: 500 })
  }
}

// POST /api/community/industry-events — Add new exhibition (Admin authorized)
export async function POST(request: NextRequest) {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ error: 'Administrative clearance required' }, { status: 403 })
    }

    const body = await request.json()
    const {
      title,
      shortTitle,
      startDate,
      endDate,
      dateDisplay,
      city,
      state,
      venue,
      focus,
      focusTags,
      organizer,
      sourceName,
      sourceUrl,
      eventType = 'Exhibition & Expo',
      priorityBadge = 'P1 Regional',
      isAnchorEvent = false,
      idealFor = [],
      whatToSee = [],
      studentMode = {},
    } = body

    if (!title || !startDate || !endDate || !city || !venue) {
      return NextResponse.json(
        { error: 'Missing required event fields: title, startDate, endDate, city, venue' },
        { status: 400 }
      )
    }

    const generatedSlug = (shortTitle || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')

    const newEvent: IndustryEvent = {
      id: `custom-event-${Date.now()}`,
      title,
      shortTitle: shortTitle || title,
      slug: generatedSlug,
      startDate,
      endDate,
      dateDisplay: dateDisplay || `${startDate} to ${endDate}`,
      monthYearBadge: new Date(startDate).toLocaleString('en-US', { month: 'short', year: 'numeric' }).toUpperCase(),
      city,
      state: state || 'India',
      venue,
      focus: focus || 'Plastics & polymer engineering showcase',
      focusTags: Array.isArray(focusTags) && focusTags.length ? focusTags : ['Polymer Exhibition'],
      organizer: organizer || 'Industry Organizing Committee',
      sourceName: sourceName || 'Official Organizer Press Release',
      sourceUrl: sourceUrl || 'https://polymerhubofindia.com',
      lastVerified: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      eventType,
      priorityBadge,
      isAnchorEvent,
      idealFor: Array.isArray(idealFor) && idealFor.length ? idealFor : ['Polymer Engineers & Industry Delegates'],
      whatToSee:
        Array.isArray(whatToSee) && whatToSee.length
          ? whatToSee
          : [{ step: '01', title: 'Exhibition Highlights', desc: focus || 'Key industry exhibits' }],
      studentMode: {
        advice: studentMode.advice || 'Attend with professional CV and student credentials.',
        keyPavilions: Array.isArray(studentMode.keyPavilions) ? studentMode.keyPavilions : ['Main Machinery & Materials Hall'],
        networkingTip: studentMode.networkingTip || 'Engage directly with stall engineers on product specifications.',
      },
    }

    const admin = getAdminClient()
    const { error } = await admin.from('industry_events').insert({
      id: newEvent.id,
      title: newEvent.title,
      short_title: newEvent.shortTitle,
      slug: newEvent.slug,
      start_date: newEvent.startDate,
      end_date: newEvent.endDate,
      date_display: newEvent.dateDisplay,
      month_year_badge: newEvent.monthYearBadge,
      city: newEvent.city,
      state: newEvent.state,
      venue: newEvent.venue,
      focus: newEvent.focus,
      focus_tags: newEvent.focusTags,
      organizer: newEvent.organizer,
      source_name: newEvent.sourceName,
      source_url: newEvent.sourceUrl,
      last_verified: newEvent.lastVerified,
      event_type: newEvent.eventType,
      priority_badge: newEvent.priorityBadge,
      is_anchor_event: Boolean(newEvent.isAnchorEvent),
      is_active: true,
      ideal_for: newEvent.idealFor,
      what_to_see: newEvent.whatToSee,
      student_mode: newEvent.studentMode,
    })

    if (error) {
      console.error('Supabase insert error in industry_events:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'New exhibition successfully published',
      event: newEvent,
    })
  } catch (err) {
    console.error('Failed to create industry event:', err)
    return NextResponse.json({ error: 'Failed to create industry event' }, { status: 500 })
  }
}

// PATCH /api/community/industry-events — Update dates, venue, or fields of an exhibition
export async function PATCH(request: NextRequest) {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ error: 'Administrative clearance required' }, { status: 403 })
    }

    const body = await request.json()
    const { id, slug, updates } = body

    const targetKey = id || slug
    if (!targetKey || !updates || typeof updates !== 'object') {
      return NextResponse.json({ error: 'Event id/slug and updates object are required' }, { status: 400 })
    }

    const existingEvents = await getMergedEvents()
    const target = existingEvents.find((e) => e.id === targetKey || e.slug === targetKey)
    if (!target) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }

    const merged: IndustryEvent = {
      ...target,
      ...updates,
      lastVerified: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    }

    if (updates.startDate && !updates.monthYearBadge) {
      merged.monthYearBadge = new Date(updates.startDate)
        .toLocaleString('en-US', { month: 'short', year: 'numeric' })
        .toUpperCase()
    }

    const admin = getAdminClient()
    const { error } = await admin.from('industry_events').upsert({
      id: merged.id,
      title: merged.title,
      short_title: merged.shortTitle,
      slug: merged.slug,
      start_date: merged.startDate,
      end_date: merged.endDate,
      date_display: merged.dateDisplay,
      month_year_badge: merged.monthYearBadge,
      city: merged.city,
      state: merged.state,
      venue: merged.venue,
      focus: merged.focus,
      focus_tags: merged.focusTags,
      organizer: merged.organizer,
      source_name: merged.sourceName,
      source_url: merged.sourceUrl,
      last_verified: merged.lastVerified,
      event_type: merged.eventType,
      priority_badge: merged.priorityBadge,
      is_anchor_event: Boolean(merged.isAnchorEvent),
      is_active: true,
      ideal_for: merged.idealFor,
      what_to_see: merged.whatToSee,
      student_mode: merged.studentMode,
      updated_at: new Date().toISOString(),
    })

    if (error) {
      console.error('Supabase upsert error in industry_events:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Exhibition details updated successfully',
      event: merged,
    })
  } catch (err) {
    console.error('Failed to update industry event:', err)
    return NextResponse.json({ error: 'Failed to update industry event' }, { status: 500 })
  }
}

// DELETE /api/community/industry-events — Archive/Delete an exhibition
export async function DELETE(request: NextRequest) {
  try {
    if (!(await requireAdmin())) {
      return NextResponse.json({ error: 'Administrative clearance required' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Event id is required' }, { status: 400 })
    }

    const admin = getAdminClient()
    const { error } = await admin
      .from('industry_events')
      .update({ is_active: false, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) {
      console.error('Supabase delete error in industry_events:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Event removed from active feed',
      deletedId: id,
    })
  } catch (err) {
    console.error('Failed to delete industry event:', err)
    return NextResponse.json({ error: 'Failed to delete industry event' }, { status: 500 })
  }
}
