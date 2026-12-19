'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { PLATFORM_COUNTS, PRICING_AMOUNTS } from '@/lib/config/platform-counts'
import {
  ACCESS_PROMISE,
  CORE_FREE_LESSONS,
  FREE_FEATURES,
  PREMIUM_FEATURES,
  type FeatureSpec,
} from '@/lib/config/premium-features'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  BookOpen,
  Cpu,
  Lock,
  Building2,
  Award,
  Crown,
  Users,
  FileText,
  Database,
  Calculator,
  FlaskConical,
  Mail,
  TrendingUp,
  Download,
  Layers
} from 'lucide-react'
import RazorpayCheckout from '@/components/RazorpayCheckout'
import Footer from '@/components/Footer'

// ==================== DATA ====================

const FEATURE_ICON_MAP: Record<FeatureSpec['iconKey'], typeof BookOpen> = {
  book: BookOpen,
  calculator: Calculator,
  flask: FlaskConical,
  database: Database,
  sparkles: Sparkles,
  award: Award,
  cpu: Cpu,
  download: Download,
  layers: Layers,
  mail: Mail,
}

const PLANS = [
  {
    id: 'free',
    name: ACCESS_PROMISE.freeTierName,
    monthlyPrice: 0,
    period: '/ FREE ACCESS',
    tagline: ACCESS_PROMISE.freeTierTagline,
    bestFor: 'Students & engineers starting in polymer science',
    badge: null,
    icon: BookOpen,
    color: '#64748B',
    features: FREE_FEATURES.map((f) => ({ icon: FEATURE_ICON_MAP[f.iconKey], text: f.label })),
    cta: 'Start Learning Free',
    ctaLink: '/signup',
    popular: false,
  },
  {
    id: 'premium',
    name: ACCESS_PROMISE.premiumTierName,
    monthlyPrice: PRICING_AMOUNTS.monthlyInr,
    period: '/ 30 days',
    tagline: ACCESS_PROMISE.premiumTierTagline,
    bestFor: 'Engineers & aspirants serious about polymer science & GATE',
    badge: null,
    icon: Crown,
    color: '#2563EB',
    features: PREMIUM_FEATURES.map((f) => ({ icon: FEATURE_ICON_MAP[f.iconKey], text: f.label })),
    cta: 'Upgrade to Premium',
    popular: true,
  },
  {
    id: 'institutional',
    name: 'Institutional Campus',
    monthlyPrice: PRICING_AMOUNTS.institutionalPerSeatInr,
    period: '/ SEAT / MO',
    tagline: 'For colleges, polytechnics, universities & engineering departments.',
    bestFor: 'Polymer & Chemical Engineering Departments',
    badge: '🏛️ For Colleges',
    icon: Building2,
    color: '#10B981',
    features: [
      { icon: Crown, text: 'Everything in Premium plan for every student & faculty' },
      { icon: Users, text: 'HOD seat allocator & student progress dashboard (/hod-dashboard)' },
      { icon: TrendingUp, text: 'Department progress & subject score analytics (/hod-analytics)' },
      { icon: Award, text: 'College-wide XP leaderboard ranking (/leaderboard)' },
      { icon: Users, text: 'Minimum 30 seats (₹2,970/month minimum commitment)' },
    ],
    cta: 'Request Campus Demo',
    ctaLink: '/enterprise',
    popular: false,
  },
]

const FAQS = [
  {
    q: 'How does payment work?',
    a: "Click 'Upgrade to Premium' to checkout securely with Razorpay. You can pay via UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, Net Banking, or wallets. Premium is activated immediately upon successful payment."
  },
  {
    q: "What's the minimum order for Institutional plans?",
    a: 'Institutional plans require a minimum of 30 seats. That means the minimum monthly commitment is ₹2,970/month (₹99 × 30 seats). For campus-wide deployments above 200 seats, we offer additional volume tiering.'
  },
  {
    q: 'Does my Premium pass auto-renew or can I get a refund?',
    a: 'No auto-renewal: both ₹149 (30-day pass) and ₹1,429 (365-day pass) are one-time Razorpay orders. Under our 7-day refund policy, you can request a full refund within 7 calendar days of payment.'
  },
  {
    q: 'What stays free without a paid plan?',
    a: `${ACCESS_PROMISE.short} The Free tier currently includes ${CORE_FREE_LESSONS} core lessons across ${PLATFORM_COUNTS.subjects} subjects, printable A4 notes, the ${PLATFORM_COUNTS.canonicalFormulas}-formula revision sheet, basic materials specs, and 15 AI queries/day.`
  },
  {
    q: 'What if I have a complex industrial calculation?',
    a: `Premium users get access to ${PLATFORM_COUNTS.industrialCalculators} industrial engineering calculators (clamping tonnage, cooling cycle, shrinkage, runner pressure drop) and email support.`
  },
  {
    q: 'Is this useful for GATE XE5 (Polymer Science and Engineering)?',
    a: 'Yes. Our curriculum covers GATE XE5 (Polymer Science and Engineering, formerly XE-F; IIT Madras 2027 cycle), links to official GATE XE papers (2016–2026 where available), and a 30-question MCQ practice set with negative marking and virtual scientific calculator (not yet expert-reviewed).'
  },
]

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-[#F8FAFC] overflow-x-hidden text-slate-900">
      
      {/* ===== HERO: Midnight Navy with Tricolor Gradient ===== */}
      <section className="relative bg-[#0B172A] overflow-hidden py-16 lg:py-24 text-white">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/images/hero/students-polymer-lab.jpg"
            alt="PolymerHub pricing"
            fill
            className="object-cover opacity-15 filter grayscale contrast-125"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A] via-[#0B172A]/90 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F8FAFC] to-transparent" />
        </div>

        {/* Ambient Radial Energy */}
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-mono font-bold tracking-wider uppercase mb-4 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#F5C518]" />
              Simple, Transparent Pricing &middot; Zero Hidden Fees
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] pb-1 tracking-tight">
              Choose How You
              <span className="block bg-gradient-to-r from-[#FF9933] via-white to-[#138808] bg-clip-text text-transparent pb-3 pt-1 leading-[1.15]">
                Learn Polymer Engineering
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-300 mt-4 max-w-2xl mx-auto leading-relaxed font-light">
              {ACCESS_PROMISE.short} Printable notes and our {PLATFORM_COUNTS.canonicalFormulas}-formula sheet are free for everyone; upgrade to unlock the {PLATFORM_COUNTS.premiumLessons} advanced Premium lessons, full calculators, and AI queries without a daily cap, subject to fair use.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <span className={`text-xs sm:text-sm font-semibold transition-colors ${billingPeriod === 'monthly' ? 'text-white' : 'text-white/40'}`}>
                30-day pass
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={billingPeriod === 'annual'}
                onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
                className="w-14 h-8 rounded-full bg-white/15 p-1 relative transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-[#F5C518] shadow-md"
                  animate={{ x: billingPeriod === 'annual' ? 24 : 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                />
              </button>
              <span className={`text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors ${billingPeriod === 'annual' ? 'text-white' : 'text-white/40'}`}>
                365-day pass
                <span className="px-2 py-0.5 rounded-full bg-[#F5C518]/20 text-[#F5C518] text-[10px] font-mono font-bold">
                  Save 20%
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PRICING CARDS ===== */}
      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, index) => {
            const isAnnual = billingPeriod === 'annual' && plan.id === 'premium'
            const displayPrice = isAnnual ? '₹1,429' : `₹${plan.monthlyPrice}`
            const displayPeriod = isAnnual ? '/ 365 days' : plan.period

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index + 0.15 }}
                className={`
                  bg-white rounded-3xl border-2 p-6 sm:p-8 relative flex flex-col justify-between transition-all
                  ${plan.popular 
                    ? 'border-[#2563EB] shadow-[0_8px_30px_rgba(37,99,235,0.14)] md:-translate-y-3' 
                    : 'border-[#E2E8F0] shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
                  }
                  hover:-translate-y-2 hover:shadow-2xl duration-300
                `}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#2563EB] text-white text-xs font-mono font-bold shadow-md">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Target Audience Label */}
                  <div className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-wider mb-2">
                    {plan.bestFor}
                  </div>

                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                      style={{ backgroundColor: `${plan.color}15`, color: plan.color }}
                    >
                      <plan.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-[#111827]">{plan.name}</h3>
                      <p className="text-xs text-[#64748B] mt-0.5">{plan.tagline}</p>
                    </div>
                  </div>

                  {/* Pricing Box */}
                  <div className="mb-6 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold text-[#111827] tracking-tight">{displayPrice}</span>
                      <span className="text-xs font-mono text-[#64748B] uppercase"> {displayPeriod}</span>
                    </div>
                    
                    {isAnnual && (
                      <div className="text-xs text-[#16A34A] font-semibold mt-1 font-mono">
                        ✓ 365-day pass, no auto-renewal &middot; Save ₹359/yr (20% off)
                      </div>
                    )}
                    {plan.id === 'institutional' && (
                      <div className="text-xs text-[#64748B] font-mono mt-1">
                        Minimum 30 seats (₹2,970/mo commit)
                      </div>
                    )}
                    {plan.id === 'premium' && !isAnnual && (
                      <div className="text-xs text-[#16A34A] font-semibold mt-1 font-mono">
                        ≈ ₹4.90 / day &middot; 30-day pass, no auto-renewal
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                        <feature.icon className="h-4 w-4 text-[#16A34A] mt-0.5 shrink-0" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div>
                  {plan.id === 'premium' ? (
                    <div>
                      <RazorpayCheckout 
                        buttonText={isAnnual ? 'Start 365-Day Pass — ₹1,429' : 'Start 30-Day Pass — ₹149'}
                        buttonClass="w-full py-3.5 rounded-xl font-bold text-white bg-[#2563EB] hover:bg-blue-700 shadow-md transition-all text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2"
                        planName={plan.name}
                        amount={isAnnual ? 1429 : 149}
                        isAnnual={isAnnual}
                      />
                      <div className="mt-3 text-center text-[11px] text-[#94A3B8] font-mono flex items-center justify-center gap-1">
                        <Lock className="h-3 w-3 text-emerald-600" />
                        UPI &middot; Cards &middot; Net Banking &middot; Wallets
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={plan.ctaLink || '/signup'}
                      className={`
                        w-full py-3.5 rounded-xl font-bold text-center transition-all block text-sm
                        ${plan.id === 'institutional' 
                          ? 'bg-[#10B981] text-white hover:bg-emerald-700 shadow-md' 
                          : 'bg-[#F1F5F9] text-[#111827] hover:bg-[#E2E8F0]'
                        }
                      `}
                    >
                      {plan.cta}
                    </Link>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="max-w-3xl mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <span className="text-xs font-mono font-bold text-[#2563EB] uppercase tracking-wider">Help &amp; Support</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] mt-1">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">Everything you need to know before getting started</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="border-2 border-[#E2E8F0] rounded-2xl overflow-hidden bg-white hover:border-[#2563EB]/40 transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors text-left"
                >
                  <span className="font-bold text-[#111827] text-sm flex items-center gap-2">
                    <span className="text-[#2563EB] font-mono">{index + 1}.</span>
                    {faq.q}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="h-4 w-4 text-[#94A3B8] shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#94A3B8] shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="px-5 pb-5 pt-1"
                    >
                      <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed border-t border-[#F1F5F9] pt-3">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== GLOBAL FOOTER WITH TRUST BAR ===== */}
      <Footer showTrustBar />

    </div>
  )
}
