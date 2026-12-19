'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Logo } from './Logo'
import { ADMIN_EMAILS } from '@/lib/admin'
import { PLATFORM_COUNTS } from '@/lib/config/platform-counts'
import { hasActivePremium } from '@/lib/subscription'

import {
  Menu, X, ChevronDown, BookOpen, Brain, Zap, Trophy,
  MessageCircle, Calculator, Play, FlaskConical, ArrowRight,
  Scale, Wrench, User, Star, Flame, GraduationCap, Users, Building, Sparkles
} from 'lucide-react'

const NAV = [
  {
    label: 'Learn',
    items: [
      { label: 'Start Here 🗺️', href: '/start', icon: BookOpen, desc: 'Complete sitemap & learning guide', color: '#7C3AED' },
      { label: `All ${PLATFORM_COUNTS.subjects} Subjects`, href: '/subjects', icon: BookOpen, desc: `${PLATFORM_COUNTS.subjects} subjects · ${PLATFORM_COUNTS.lessons} lessons`, color: '#1D4ED8' },
      { label: 'Reference Library', href: '/library', icon: BookOpen, desc: `${PLATFORM_COUNTS.referenceBooks} curated reference books & guides`, color: '#1D4ED8' },
      { label: 'GATE XE5 Mock Test', href: '/gate-mock', icon: Trophy, desc: '30 questions · 60 min · negative marking', color: '#7C3AED' },
      { label: 'Polymer AI Copilot', href: '/ai-tutor', icon: Brain, desc: 'AI technical study assistant', color: '#15803D' },
      { label: 'Practice Questions', href: '/practice', icon: Zap, desc: '50+ MCQs across all subjects', color: '#CA8A04' },
      { label: 'Student Forum', href: '/forum', icon: MessageCircle, desc: 'Ask classmates, get answers', color: '#7C3AED' },
      { label: 'Study Groups', href: '/study-groups', icon: Users, desc: 'Form groups, track progress', color: '#1D4ED8' },
      { label: 'Leaderboard', href: '/leaderboard', icon: Trophy, desc: 'Compare XP rankings & streaks', color: '#CA8A04' },
      { label: 'Community & Events', href: '/community', icon: Users, desc: 'Webinars, mentorship & live events', color: '#EA580C' },
      { label: 'Company Challenges', href: '/practice/challenges', icon: Trophy, desc: 'Solve industry cases for XP', color: '#7C3AED' },
      { label: 'Student Projects', href: '/projects', icon: GraduationCap, desc: 'Case studies & student portfolios', color: '#1D4ED8' },
    ]
  },
  {
    label: 'Explore',
    items: [
      { label: 'Today in Plastics', href: '/today', icon: Flame, desc: 'Daily market benchmarks & industry news', color: '#EA580C' },
      { label: 'History of Plastics', href: '/history', icon: BookOpen, desc: '162 years that remade civilization', color: '#1D4ED8' },
      { label: 'World of Plastic', href: '/world', icon: FlaskConical, desc: '7 major polymer manufacturing sectors', color: '#15803D' },
      { label: 'Video Library', href: '/videos', icon: Play, desc: 'NPTEL & industry lecture videos', color: '#1D4ED8' },
      { label: 'Education Hub', href: '/education', icon: GraduationCap, desc: '84 programs & 17 scholarships', color: '#7C3AED' },
      { label: 'Research Hub', href: '/research', icon: FlaskConical, desc: 'Academic papers & patent filing', color: '#1D4ED8' },
      { label: '3D Virtual Labs', href: '/simulations', icon: Zap, desc: 'Interactive polymer 3D simulations', color: '#CA8A04' },
      { label: 'GATE XE5 Guide 🎯', href: '/gate-xe-f', icon: Trophy, desc: 'GATE XE5 (formerly XE-F) syllabus & PYQs', color: '#2563EB' },
    ]
  },
  {
    label: 'Tools',
    items: [
      { label: 'Master Formula Library', href: '/formulas', icon: BookOpen, desc: `GATE 2027 XE5 & ${PLATFORM_COUNTS.subjects} subjects formula library`, color: '#2563EB' },
      { label: 'Engineering Calculators', href: '/calculators', icon: Calculator, desc: 'Tonnage, cooling & shrinkage solvers', color: '#CA8A04' },
      { label: 'Defect Troubleshooter', href: '/troubleshooter', icon: Wrench, desc: 'Rosato injection & extrusion fixes', color: '#EA580C' },
      { label: 'Property Comparator', href: '/comparator', icon: Scale, desc: 'Compare 13 polymer families & typical properties', color: '#1D4ED8' },
      { label: 'Materials & 3D Lab', href: '/materials', icon: FlaskConical, desc: 'Interactive 3D models & polymer property specs', color: '#7C3AED' },
      { label: 'Career Tracks', href: '/careers', icon: Trophy, desc: '6 polymer engineering career tracks', color: '#15803D' },
      { label: 'Enterprise Portal', href: '/enterprise', icon: Building, desc: 'Corporate training & solutions', color: '#15803D' },
      { label: 'GATE Mock Exam Simulator', href: '/gate-mock', icon: Trophy, desc: '5-Q untimed demo & 30-Q MCQ set (not yet expert-reviewed)', color: '#7C3AED' },
    ]
  },
]

type Profile = {
  full_name: string | null
  avatar_url: string | null
  subscription_status: string | null
  subscription_end_date?: string | null
  xp_points: number
  current_streak: number
  is_recruiter?: boolean | null
  role?: string | null
}

export default function Navbar() {
  const pathname = usePathname()
  const supabase = createClient()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<import('@supabase/supabase-js').Session | null>(null)

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      if (session) {
        const { data } = await supabase
          .from('profiles')
          .select('full_name, avatar_url, subscription_status, subscription_end_date, xp_points, current_streak, is_recruiter, role')
          .eq('id', session.user.id)
          .single()
        if (data) setProfile(data)
      }
    }
    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session)
      if (session) {
        const { data } = await supabase.from('profiles')
          .select('full_name, avatar_url, subscription_status, subscription_end_date, xp_points, current_streak, is_recruiter, role')
          .eq('id', session.user.id).single()
        if (data) setProfile(data)
      } else setProfile(null)
    })
    return () => subscription.unsubscribe()
  }, [supabase])

  const isAdmin = Boolean(
    (profile?.role === 'admin' || profile?.role === 'organization_owner') ||
    (session?.user?.email && ADMIN_EMAILS.includes(session.user.email.toLowerCase()))
  )

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('[data-navbar]')) setActiveDropdown(null)
    }
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('keydown', keyHandler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('keydown', keyHandler)
    }
  }, [])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isPremium = hasActivePremium(profile)

  // Dedicated campaign landing pages (/launch, /landing) use LandingNavbar exclusively
  if (pathname === '/launch' || pathname === '/landing') {
    return null
  }

  return (
    <>
      {/* ── NAVBAR ─────────────────────────────────────────────────────────────
          position: sticky, top: 0, z-index: 50
          Height is fixed at 56px desktop / 52px mobile
          Page content starts BELOW this — never underneath it
      ──────────────────────────────────────────────────────────────────────── */}
      <nav
        data-navbar
        className="sticky top-0 left-0 right-0 z-[100] bg-white border-b border-slate-200 shadow-xs h-[72px] sm:h-[76px] 2xl:h-[84px] gpu-accelerated"
      >
        <div className="h-full max-w-7xl 2xl:max-w-[1600px] 3xl:max-w-[1850px] 4xl:max-w-[2400px] mx-auto px-4 sm:px-6 2xl:px-8 flex items-center justify-between gap-4 2xl:gap-8">

          {/* Logo & Desktop links */}
          <div className="flex items-center gap-6 2xl:gap-10">
            <Logo />

            <div className="hidden md:flex items-center gap-1">
              {NAV.map(section => (
                <div key={section.label} className="relative">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === section.label ? null : section.label)}
                    className="flex items-center gap-1.5 px-3.5 2xl:px-4 py-2 rounded-xl font-mono text-xs 2xl:text-sm font-black uppercase tracking-wider text-slate-800 hover:bg-slate-900 hover:text-white transition-all shadow-2xs"
                    style={{
                      backgroundColor: activeDropdown === section.label ? '#0A0A0A' : undefined,
                      color: activeDropdown === section.label ? 'white' : undefined,
                    }}
                  >
                    {section.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === section.label ? 'rotate-180' : ''}`} />
                  </button>

                  {activeDropdown === section.label && (
                    <div
                      className="absolute top-full left-0 mt-2 w-[640px] 2xl:w-[700px] grid grid-cols-2 p-3 gap-1.5 rounded-2xl border-2 border-slate-900 bg-white z-[110] shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150"
                      style={{ boxShadow: '4px 4px 0px 0px #0A0A0A' }}
                    >
                      {section.items.map(item => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all group ${
                              isActive
                                ? 'bg-blue-50 border-blue-200 text-blue-950'
                                : 'border-transparent hover:bg-slate-50 hover:border-slate-200 text-slate-800'
                            }`}
                          >
                            <div
                              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white shadow-xs group-hover:scale-105 transition-transform mt-0.5"
                              style={{ backgroundColor: item.color }}
                            >
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-sans text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                                {item.label}
                              </div>
                              <div className="font-sans text-[11px] sm:text-xs text-slate-500 font-normal leading-snug line-clamp-1 mt-0.5">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Direct Launch Overview Pill */}
            <Link
              href="/launch"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-600 hover:text-white transition-all shadow-xs"
            >
              <span>Launch Overview 🚀</span>
            </Link>
          </div>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            {session ? (
              <>
                {profile && profile.current_streak > 0 && (
                  <Link href="/leaderboard"
                    className="flex items-center gap-1.5 border border-slate-200 bg-slate-50 rounded-xl px-3 py-1.5 hover:border-slate-900 transition-all text-xs font-mono font-bold shadow-xs"
                    title="Your streak">
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    <span className="font-mono text-xs font-black">{profile.current_streak}</span>
                  </Link>
                )}
                {profile && (
                  <Link href="/leaderboard"
                    className="flex items-center gap-1.5 border border-amber-200 bg-amber-50 rounded-xl px-3 py-1.5 hover:border-amber-400 transition-all text-xs font-mono font-bold text-amber-900 shadow-xs"
                    title="Your XP">
                    <Star className="w-3.5 h-3.5 text-yellow-600" />
                    <span className="font-mono text-xs font-black">{(profile.xp_points ?? 0).toLocaleString()}</span>
                  </Link>
                )}
                {isPremium && (
                  <span className="font-mono text-[8px] font-black border-2 px-2 py-0.5 uppercase"
                    style={{ borderColor: '#CA8A04', color: '#CA8A04' }}>
                    ⭐ Premium
                  </span>
                )}
                {isAdmin && (
                  <Link href="/admin/feedback"
                    className="font-mono text-[8px] font-black border-2 px-2 py-0.5 uppercase bg-amber-100 border-amber-600 text-amber-900 hover:bg-amber-200 transition-colors flex items-center gap-1 shadow-2xs"
                    title="Administrative Feedback Desk & System Overview">
                    🛡️ Admin Desk
                  </Link>
                )}
                {profile?.is_recruiter && (
                  <Link href="/recruiter"
                    className="font-mono text-[8px] font-black border-2 px-2 py-0.5 uppercase bg-blue-50 border-blue-600 text-blue-600 hover:bg-blue-100 transition-colors">
                    💼 Recruiter Portal
                  </Link>
                )}
                <Link href="/dashboard"
                  className="flex items-center gap-2 border-4 border-black px-3 py-1 hover:bg-black hover:text-white group transition-colors"
                  style={{ boxShadow: '2px 2px 0px 0px #0A0A0A' }}>
                  {profile?.avatar_url ? (
                    <img src={profile.avatar_url} alt="avatar" className="w-5 h-5 object-cover border border-black" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                    {profile?.full_name?.split(' ')[0] ?? 'Dashboard'}
                  </span>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login"
                  className="font-mono text-[10px] font-bold px-3 py-1.5 border-2 border-black hover:bg-black hover:text-white transition-colors uppercase tracking-wider">
                  Sign In
                </Link>
                <Link href="/pricing"
                  className="font-mono text-[10px] font-bold px-4 py-1.5 border-4 border-black bg-yellow-400 hover:bg-yellow-300 transition-colors uppercase tracking-wider flex items-center gap-1.5"
                  style={{ boxShadow: '2px 2px 0px 0px #0A0A0A' }}>
                  ₹149 / 30 days <ArrowRight className="w-3 h-3" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden border-4 border-black w-11 h-11 flex items-center justify-center hover:bg-black hover:text-white transition-colors flex-shrink-0 active:scale-95"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* ── MOBILE DRAWER ───────────────────────────────────────────────────────
          Fixed overlay — sits on top of everything
          Does NOT push page content down
      ──────────────────────────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] md:hidden" style={{ top: '72px' }}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />

          {/* Drawer — 100dvh dynamic viewport + safe area padding */}
          <div className="absolute top-0 left-0 right-0 bg-white border-b-4 border-black max-h-[calc(100vh-72px)] max-h-[calc(100dvh-72px)] overflow-y-auto shadow-2xl animate-in slide-in-from-top-2 duration-200 pb-[env(safe-area-inset-bottom,24px)] overscroll-contain">

            {/* Auth section */}
            {session ? (
              <>
                <div className="border-b-4 border-black px-4 py-3 flex items-center gap-3 bg-black">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="avatar"
                    className="w-10 h-10 object-cover border-2 border-yellow-400 flex-shrink-0 rounded-sm" />
                ) : (
                  <div className="w-10 h-10 bg-violet-700 border-2 border-yellow-400 flex items-center justify-center flex-shrink-0 rounded-sm">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm text-white truncate">{profile?.full_name ?? 'Student'}</div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {isPremium && <span className="font-mono text-[9px] text-yellow-400 font-bold uppercase">⭐ Premium</span>}
                    {profile && <span className="font-mono text-[9px] text-white/70 font-semibold">{profile.xp_points} XP</span>}
                    {profile && profile.current_streak > 0 && (
                      <span className="font-mono text-[9px] text-orange-400 font-bold">🔥 {profile.current_streak} Streak</span>
                    )}
                  </div>
                </div>
                <Link href="/dashboard"
                  className="font-mono text-[10px] font-bold border-2 border-yellow-400 text-yellow-400 px-3 py-1.5 uppercase hover:bg-yellow-400 hover:text-black transition-colors min-h-[36px] flex items-center justify-center">
                  Dashboard
                </Link>
              </div>
              {session && isAdmin && (
                <div className="bg-amber-100 border-b-4 border-black px-4 py-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-black text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
                    Admin Clearance
                  </span>
                  <Link
                    href="/admin/feedback"
                    className="font-mono text-[10px] font-black uppercase bg-amber-500 hover:bg-amber-400 text-black border-2 border-black px-2.5 py-1 transition-colors"
                  >
                    Feedback Desk &rarr;
                  </Link>
                </div>
              )}
            </>
            ) : (
              <div className="border-b-4 border-black px-4 py-3 flex gap-3">
                <Link href="/login"
                  className="flex-1 font-mono text-[11px] font-bold border-4 border-black px-3 py-2.5 text-center uppercase hover:bg-black hover:text-white transition-colors min-h-[44px] flex items-center justify-center">
                  Sign In
                </Link>
                <Link href="/pricing"
                  className="flex-1 font-mono text-[11px] font-bold border-4 border-black bg-yellow-400 px-3 py-2.5 text-center uppercase min-h-[44px] flex items-center justify-center"
                  style={{ boxShadow: '2px 2px 0px 0px #0A0A0A' }}>
                  ₹149 / 30 days
                </Link>
              </div>
            )}

            {/* Launch Overview Mobile Direct Link */}
            <div className="border-b-4 border-black bg-blue-50">
              <Link
                href="/launch"
                className="flex items-center justify-between px-4 py-3 text-blue-950 hover:bg-blue-100 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center border-2 border-black">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-xs font-black uppercase tracking-wider">Launch Overview 🚀</div>
                    <div className="font-mono text-[9px] text-blue-700">Platform proof, live tools &amp; pricing</div>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-black bg-blue-600 text-white px-2 py-0.5 rounded border border-black uppercase">
                  Explore &rarr;
                </span>
              </Link>
            </div>

            {/* Nav sections */}
            {NAV.map(section => (
              <div key={section.label} className="border-b-4 border-black">
                <div className="px-4 py-2 bg-black flex items-center justify-between">
                  <span className="font-mono text-[10px] font-black text-yellow-400 uppercase tracking-widest">
                    {section.label}
                  </span>
                  <span className="font-mono text-[9px] text-white/40">{section.items.length} links</span>
                </div>
                {section.items.map(item => {
                  const Icon = item.icon
                  const isActive = pathname === item.href
                  return (
                    <Link key={item.href} href={item.href}
                      className="flex items-center gap-3.5 px-4 py-3 border-b border-slate-100 last:border-0 transition-colors min-h-[48px]"
                      style={{ backgroundColor: isActive ? '#0A0A0A' : undefined, color: isActive ? 'white' : undefined }}>
                      <div className="w-8 h-8 border-2 border-black rounded-lg flex items-center justify-center flex-shrink-0 shadow-2xs"
                        style={{ backgroundColor: item.color }}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-sans text-xs font-bold uppercase tracking-wider truncate">{item.label}</div>
                        <div className={`font-sans text-[11px] truncate mt-0.5 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  )
                })}
              </div>
            ))}

            {/* Bottom links */}
            <div className="border-b-4 border-black">
              {[
                { label: 'Achievements & Badges', href: '/achievements', icon: Trophy },
                { label: 'Profile Settings', href: '/profile', icon: User },
              ].map(item => {
                const Icon = item.icon
                return (
                  <Link key={item.href} href={item.href}
                    className="flex items-center gap-3.5 px-4 py-3.5 border-b border-slate-100 last:border-0 hover:bg-slate-100 transition-colors min-h-[48px]">
                    <Icon className="w-4 h-4 text-slate-700" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">{item.label}</span>
                  </Link>
                )
              })}
            </div>

            {session && (
              <div className="px-4 py-3 bg-slate-50">
                <button
                  onClick={async () => { await supabase.auth.signOut(); window.location.href = '/' }}
                  className="w-full font-mono text-[10px] font-bold text-red-600 uppercase tracking-wider border-2 border-red-200 bg-red-50 py-2.5 min-h-[44px] hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors rounded-lg">
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
