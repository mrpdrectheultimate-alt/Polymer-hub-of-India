import { Metadata } from 'next'
import { getRealSignupCount } from '@/lib/data/platform-stats'
import AnnouncementBar from '@/components/landing/AnnouncementBar'
import LandingNavbar from '@/components/landing/LandingNavbar'
import Hero from '@/components/landing/Hero'
import ProofStrip from '@/components/landing/ProofStrip'
import WhyPolymerHub from '@/components/landing/WhyPolymerHub'
import InteractiveDemo from '@/components/landing/InteractiveDemo'
import AudienceCards from '@/components/landing/AudienceCards'
import FeatureShowcase from '@/components/landing/FeatureShowcase'
import GateSection from '@/components/landing/GateSection'
import ComparisonTable from '@/components/landing/ComparisonTable'
import IndustrySection from '@/components/landing/IndustrySection'
import PricingSection from '@/components/landing/PricingSection'
import CommunitySection from '@/components/landing/CommunitySection'
import FounderSection from '@/components/landing/FounderSection'
import FAQSection from '@/components/landing/FAQSection'
import FinalCTA from '@/components/landing/FinalCTA'
import LandingFooter from '@/components/landing/LandingFooter'

import { PLATFORM_COUNTS } from '@/lib/config/platform-counts'

export const metadata: Metadata = {
  title: 'PolymerHub of India — Master Polymer Engineering | From Molecules to Manufacturing',
  description: "Building India's dedicated, integrated learning and engineering platform for polymer science, plastics manufacturing technology, practical solvers, and GATE XE5 (Polymer Science and Engineering) preparation.",
  keywords: [
    'polymer engineering',
    'plastics technology',
    'GATE XE5',
    'GATE polymer science',
    'CIPET learning',
    'injection moulding defect troubleshooting',
    'clamping tonnage calculator',
    'polymer chemistry',
    'mould design',
    'extrusion parameters',
    'PolymerHub India'
  ],
  openGraph: {
    title: 'PolymerHub of India — Master Polymer Engineering',
    description: `${PLATFORM_COUNTS.subjects} subjects, ${PLATFORM_COUNTS.lessons} curriculum lessons, ${PLATFORM_COUNTS.industrialCalculators} industrial calculators, 3D models, and dedicated GATE XE5 preparation. 100% Free Core Access.`,
    url: 'https://polymerhubofindia.com/launch',
    siteName: 'PolymerHub of India',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=630&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'PolymerHub of India — Polymer Science and Plastics Engineering Platform',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PolymerHub of India — Master Polymer Engineering',
    description: "India's dedicated platform for plastics and polymer engineers. From molecules to manufacturing.",
    images: ['https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=630&auto=format&fit=crop&q=80'],
  },
  alternates: {
    canonical: 'https://polymerhubofindia.com/launch',
  },
}

export const revalidate = 300

export default async function LaunchLandingPage() {
  const realSignupCount = await getRealSignupCount()

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* 1. Global Announcement Banner (Direct WhatsApp & LaunchBase Hook) */}
      <AnnouncementBar />

      {/* 2. Focused Landing Header */}
      <LandingNavbar />

      {/* 3. Hero Section (Centered AgentHub/Claude Style with Direct Waitlist Engine & Window Mockup) */}
      <Hero realSignupCount={realSignupCount} />

      {/* 4. Why PolymerHub Exists (The Fragmented Knowledge Narrative) */}
      <WhyPolymerHub />

      {/* 5. Interactive Aha Demonstration (Non-gated Defect / Calc / GATE preview) */}
      <InteractiveDemo />

      {/* 6. Audience Pathways (College/CIPET vs GATE vs Shop Floor) */}
      <AudienceCards />

      {/* 7. Full Ecosystem Feature Showcase */}
      <FeatureShowcase />

      {/* 8. Dedicated GATE XE5 Section */}
      <GateSection />

      {/* 9. Honest Category Comparison Table (AgentHub Matrix Style) */}
      <ComparisonTable realSignupCount={realSignupCount} />

      {/* 10. Live Industry Intelligence & Daily Dispatches */}
      <IndustrySection />

      {/* 11. Transparent Pricing (Free Forever vs ₹149/mo) */}
      <PricingSection />

      {/* 13. Official Community Network (WhatsApp & Telegram) */}
      <CommunitySection />

      {/* 14. Mission & Technical Architecture Initiative */}
      <FounderSection />

      {/* 15. Frequently Asked Questions */}
      <FAQSection />

      {/* 16. Final Sticky Call-to-Action */}
      <FinalCTA realSignupCount={realSignupCount} />

      {/* 17. Focused Landing Footer with Direct Navigation & Legal Charter */}
      <LandingFooter />

    </div>
  )
}
