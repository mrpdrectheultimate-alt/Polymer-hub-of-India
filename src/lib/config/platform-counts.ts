// src/lib/config/platform-counts.ts
// Single source of truth for verified, code- and database-counted platform inventory.
// Verified 6 Dec 2026 against codebase arrays and Supabase tables.

export const PLATFORM_COUNTS = {
  /** Verified count in Supabase `subjects` table and ALL_SUBJECTS / SUBJECT_OPTIONS */
  subjects: 19,
  /** Verified count in Supabase `lessons` table */
  lessons: 216,
  /** Verified count of free core lessons (`is_premium = false`) */
  coreFreeLessons: 191,
  /** Verified count of Premium-gated lessons (`is_premium = true`) */
  premiumLessons: 25,
  /** Verified count in Supabase `education_programs` table */
  educationPrograms: 85,
  /** Verified count in Supabase `scholarships` table */
  scholarships: 17,
  /** Verified count in Supabase `videos` table */
  videos: 357,
  /** Exact length of MASTER_CANONICAL_FORMULAS in src/lib/formulas/formulas-data.ts */
  canonicalFormulas: 32,
  /** Exact count of MASTER_CANONICAL_FORMULAS items where is_gate === true */
  gateFormulas: 28,
  /** Exact length of CALCULATORS in src/app/calculators/page.tsx */
  industrialCalculators: 8,
  /** Exact length of LAB_BENCHES in src/app/simulations/page.tsx */
  astmTestingBenches: 12,
  /** Additional interactive molecular & process visualizers rendered in src/app/simulations/page.tsx */
  processSimulators: 9,
  /** Combined interactive virtual simulation components (12 ASTM/ISO benches + 9 visualizers) */
  totalVirtualLabs: 21,
  /** Active consenting mentors in Supabase `mentorship_profiles` (0 until written consent) */
  activeMentors: 0,
  /** Verified industry events in src/lib/industry_events_data.ts */
  tradeExpos: 26,
  /** Curated reference books / guides highlighted across curriculum */
  referenceBooks: 20,
} as const

export const PRICING_AMOUNTS = {
  monthlyInr: 149,
  annualInr: 1429,
  institutionalPerSeatInr: 99,
} as const
