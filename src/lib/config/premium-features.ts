// src/lib/config/premium-features.ts
// Single source of truth for Free vs. Premium features, access promises, and AI disclaimers.
// Consumed by /pricing, /upgrade, /terms, /refund, /gate-xe-f, and landing pricing cards.

import { PLATFORM_COUNTS } from './platform-counts'

export const CORE_FREE_LESSONS = PLATFORM_COUNTS.lessons - 25 // 191 core lessons free; 25 advanced/specialty lessons are Premium

export const ACCESS_PROMISE = {
  short: 'Core curriculum lessons are free to read; any change will be announced in advance.',
  freeTierName: 'Free Tier',
  freeTierPeriod: 'Free Core Access',
  freeTierTagline: 'Core curriculum lessons, printable notes, 32-formula sheet, and foundational tools.',
  premiumTierName: 'Premium',
  premiumTierTagline: 'All 25 advanced Premium lessons, full industrial calculators, ASTM benches, and extended AI limits.',
  noCertificatesNote: 'PolymerHub does not currently issue completion certificates.',
} as const

export const AI_TUTOR_DISCLAIMER =
  'AI Copilot draws on internal curriculum notes and general language-model weights; answers can make mistakes — check against your textbook.'

export interface FeatureSpec {
  id: string
  label: string
  /** Optional key matching an icon in UI components */
  iconKey: 'book' | 'calculator' | 'flask' | 'database' | 'sparkles' | 'award' | 'cpu' | 'download' | 'layers' | 'mail'
}

export const FREE_FEATURES: readonly FeatureSpec[] = [
  {
    id: 'free-lessons',
    label: `${CORE_FREE_LESSONS} core curriculum lessons across all ${PLATFORM_COUNTS.subjects} subjects`,
    iconKey: 'book',
  },
  {
    id: 'free-notes-formulas',
    label: `Printable A4 lesson study notes & ${PLATFORM_COUNTS.canonicalFormulas}-formula revision sheet (free for all students)`,
    iconKey: 'download',
  },
  {
    id: 'free-calculators',
    label: '3 core shop-floor press solvers (Tonnage, Shrinkage, Cycle Time)',
    iconKey: 'calculator',
  },
  {
    id: 'free-labs',
    label: '3 foundational virtual ASTM testing labs (Tensile, MFI, Izod Impact)',
    iconKey: 'flask',
  },
  {
    id: 'free-materials',
    label: '36 base & engineering polymer property specs (PP, HDPE, PC, PA66)',
    iconKey: 'database',
  },
  {
    id: 'free-ai',
    label: '15 AI Polymer Copilot queries per day',
    iconKey: 'sparkles',
  },
  {
    id: 'free-gate',
    label: 'Official GATE XE paper links (2016–2026 where available) & 5-question demo MCQ set (not yet expert-reviewed)',
    iconKey: 'award',
  },
  {
    id: 'free-viewer',
    label: 'Interactive 3D molecular viewer & shop-floor defect troubleshooter',
    iconKey: 'layers',
  },
] as const

export const PREMIUM_FEATURES: readonly FeatureSpec[] = [
  {
    id: 'prem-core-plus',
    label: 'Everything in the Free tier included',
    iconKey: 'sparkles',
  },
  {
    id: 'prem-lessons',
    label: `All 25 advanced & specialty Premium lessons (full ${PLATFORM_COUNTS.lessons}-lesson library)`,
    iconKey: 'book',
  },
  {
    id: 'prem-calculators',
    label: `All ${PLATFORM_COUNTS.industrialCalculators} industrial shop-floor press calculators`,
    iconKey: 'calculator',
  },
  {
    id: 'prem-labs',
    label: `All ${PLATFORM_COUNTS.astmTestingBenches} virtual ASTM testing benches (DSC, TGA, HDT, Vicat, etc.)`,
    iconKey: 'flask',
  },
  {
    id: 'prem-gate-mock',
    label: 'Step-by-step rationales & explanations on GATE XE5 Q6–Q30 (not yet expert-reviewed)',
    iconKey: 'award',
  },
  {
    id: 'prem-ai',
    label: 'AI Polymer Copilot & GATE Coach without a daily cap, subject to fair use',
    iconKey: 'cpu',
  },
  {
    id: 'prem-materials',
    label: '14 specialty high-performance polymer specs (PEEK, PTFE, PVDF, PEI — 50 total)',
    iconKey: 'database',
  },
  {
    id: 'prem-support',
    label: 'Email support',
    iconKey: 'mail',
  },
] as const

export const GATE_TIER_FEATURES = {
  guest: [
    { label: 'Official GATE XE paper links (2025–2026 open without sign-in)', available: true },
    { label: '5-question demo practice set (untimed, MCQs only)', available: true },
    { label: 'Full 30-question practice set', available: false },
    { label: 'Saved attempt history & XP leaderboard', available: false },
  ],
  freeAccount: [
    { label: 'Official GATE XE paper links (2016–2026 where available; 2025–2026 open without sign-in)', available: true },
    { label: 'Full 30-question MCQ practice set (60 min, not yet expert-reviewed)', available: true },
    { label: 'Saved practice score history & XP leaderboard', available: true },
    { label: 'Step-by-step rationales on Q6–Q30', available: false },
  ],
  premium: [
    { label: 'Step-by-step rationales & explanations on Q6–Q30 (not yet expert-reviewed)', available: true },
    { label: 'AI GATE Coach without a daily cap, subject to fair use (answers can make mistakes — check against your textbook)', available: true },
    { label: `All 25 advanced Premium lessons & all ${PLATFORM_COUNTS.industrialCalculators} press calculators`, available: true },
    { label: `All ${PLATFORM_COUNTS.astmTestingBenches} virtual ASTM/ISO testing benches`, available: true },
  ],
} as const

export const LEGAL_PREMIUM_SUMMARY =
  `Premium is a one-time pass: ₹149 for 30 days or ₹1,429 for 365 days. It does not renew automatically. Premium includes AI Tutor access without a daily cap, subject to fair use. It unlocks all 25 advanced/specialty Premium lessons, all ${PLATFORM_COUNTS.industrialCalculators} industrial calculators, all ${PLATFORM_COUNTS.astmTestingBenches} virtual ASTM benches, specialty polymer specs, and GATE XE5 MCQ practice rationales on Q6–Q30 (not yet expert-reviewed). Core curriculum lessons (${CORE_FREE_LESSONS} lessons), printable A4 study notes, and the ${PLATFORM_COUNTS.canonicalFormulas}-formula revision sheet remain free to access.`
