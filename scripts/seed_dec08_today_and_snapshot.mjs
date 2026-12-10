import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !serviceKey) {
  console.error('Missing Supabase URL or Service Role key in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, serviceKey)

const PUBLISH_DATE = '2026-12-08'

const STORIES = [
  {
    headline: 'Tuesday India Polymer Desk: Reliance Activates Dec 8 PP Price Protection While OPaL Rolls Out Dec AMSP Incentives',
    summary: 'Effective December 8, 2026, Reliance Industries activated Polypropylene (PP) Price Protection across both Domestic Sales (DI) and Deemed Sales (DE) until the next official revision, stabilizing trade after early-December cuts across PP (-₹10–13/kg) and Dec 4 PVC (-₹6/kg). Parallelly, ONGC Petro additions (OPaL) announced December AMSP-linked volume incentives of ₹3.00–₹3.50/kg for PP and ₹2.50–₹3.00/kg for PE.',
    source_name: 'Plastemart & Plastic4trade Trade Desk',
    source_url: 'https://www.plastic4trade.com',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative port & polymer logistics photograph (Unsplash)',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-08T06:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Brent Crude Extends 4-Day Slide Below $90 to ~$89.40–$89.75/bbl on Tuesday Trade Amid Supply Surplus Concerns',
    summary: 'Extending Monday’s settle near $89.89/bbl, Brent crude futures slipped for a fourth consecutive session on Tuesday, December 8, trading between $89.40 and $89.75 per barrel. Global supply surplus expectations outweighed Strait of Hormuz tanker tensions, easing upstream naphtha and olefin feedstock pressure ahead of Asian monomer negotiations.',
    source_name: 'TradingEconomics & Energy Market Monitor',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative industrial feedstock facility photograph (Unsplash)',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'polymer-degradation-and-stabilization',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-08T06:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'European Bioplastics 2026 Data: Global Capacity Hits 7.17 Mt as India & Asia Gain Share in Bio-Packaging',
    summary: 'Released during the European Bioplastics (EUBP) Conference in Berlin, the nova-Institute / EUBP Market Data Update 2026 puts global bioplastics production capacity at 7.17 million tonnes, projected to reach 9.66 million tonnes by 2031. Biobased lines operate near ~71% utilization versus ~31% for fossil-based biodegradable grades (PBAT/PBS), while India overtook South Korea in biodegradable/compostable packaging patents.',
    source_name: 'European Bioplastics (EUBP) & nova-Institute',
    source_url: 'https://www.european-bioplastics.org',
    image_url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative manufacturing facility photograph (Unsplash)',
    category: 'Bioplastics',
    region: 'Global',
    related_lesson_slug: 'the-sustainable-plastics-landscape-bio-based-biodegradable-and-compostable',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-08T05:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'BIS QCO Compliance Tracker: Petrochemical Suspensions & Jan 2027 Packaging Deadlines Under Year-End Review',
    summary: 'Indian petrochemical buyers and industrial sack converters continue tracking staged Bureau of Indian Standards (BIS) Quality Control Order (QCO) windows. DCPC’s temporary suspension of the Linear Alkyl Benzene (LAB) QCO runs through December 31, 2026, while enforcement dates for HDPE/PP woven cement sacks (IS 11652:2017) and laminated mail sacks (IS 17399:2020) stand extended to January 6, 2027.',
    source_name: 'Department of Chemicals & Petrochemicals (DCPC) / BIS Monitor',
    source_url: 'https://chemicals.gov.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative regulatory & policy documentation photograph (Unsplash)',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-08T05:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'CPCB Common EPR Portal Tightens Category-Locked Certificate Audits After Legacy System Migration',
    summary: 'Following CPCB’s complete migration from the discontinued legacy plastic portal to the unified Common EPR Portal (epr.cpcb.gov.in), Producers, Importers, and Brand Owners (PIBOs) face heightened invoice matching and category-locked certificate tracking. Cross-category offsetting remains prohibited as digital verification enforces category-wise PWM recycling targets.',
    source_name: 'CPCB Common EPR Portal Monitor',
    source_url: 'https://epr.cpcb.gov.in',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative polymer waste sorting photograph (Unsplash)',
    category: 'Sustainability',
    region: 'India',
    related_lesson_slug: 'epr-extended-producer-responsibility-compliance-frameworks-in-india',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-08T04:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Chemical Recycling Splits Paths: Plastic Energy Expands Seville Plant While Brightmark Cancels Georgia Facility',
    summary: 'Recent December investment updates reflect heightened selectivity across plastics-to-oil chemical recycling: Plastic Energy announced plans to more than double its Seville, Spain plant capacity toward 10,000 tonnes/year by 2028 to produce TACOIL circular feedstock, whereas Brightmark canceled its planned Thomaston, Georgia plant and refocused on mechanical recycling lines at its Indiana facility.',
    source_name: 'ChemAnalyst & Resource Recycling',
    source_url: 'https://www.chemanalyst.com',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative chemical engineering laboratory photograph (Unsplash)',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'chemical-recycling-pyrolysis-depolymerization-and-solvolysis',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-08T04:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Northwestern Chemists Develop Catalytic Process to Depolymerize Mixed & Dyed Nylon-6 Textiles and Nets',
    summary: 'Scientists at Northwestern University demonstrated a selective catalytic process capable of depolymerizing dyed or blended Nylon-6 textiles, carpets, and ocean-recovered fishing nets back into clean lactam building blocks. Tolerating colorants and mixed textile fibers reduces pre-sorting bottlenecks in closed-loop polyamide-6 chemical recycling.',
    source_name: 'Materials Chemistry & Circular Polyamide Brief',
    source_url: 'https://www.digitaljournal.com',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative polymer fibers & science photograph (Unsplash)',
    category: 'Innovation',
    region: 'Global',
    related_lesson_slug: 'ring-opening-polymerization-nylon-6-and-polycaprolactone',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-08T03:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Plastics Engineering Study Examines Mechanical Reprocessing Degradation vs Contaminant Removal in PP & PS',
    summary: 'A December 2026 study published in Plastics Engineering evaluates the processing trade-off between aggressive washing/devolatilization for contaminant removal and thermo-mechanical chain scission during extrusion reprocessing of recycled polypropylene (PP) and polystyrene (PS). Results underscore tight melt-filtration, shear-heat limits, and re-stabilization to maintain impact toughness.',
    source_name: 'Plastics Engineering (SPE Journal)',
    source_url: 'https://www.plasticsengineering.org',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative polymer processing & quality testing photograph (Unsplash)',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'mechanical-recycling-collection-sorting-and-reprocessing',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-08T03:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Tuesday Polymer Milestone: Eugene Cook Bingham (Born Dec 8, 1878), Who Coined "Rheology" & Plastic Flow',
    summary: 'Born on December 8, 1878, American chemist Eugene Cook Bingham helped establish modern rheology—coining the term alongside Markus Reiner—and formulated the Bingham plastic yield-stress equation in his 1922 book Fluidity and Plasticity. His work underpins non-Newtonian polymer melt flow and is commemorated by the Society of Rheology’s Bingham Medal.',
    source_name: 'Society of Rheology & Scientific History Archive',
    source_url: 'https://www.rheology.org',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative laboratory rheology instrumentation photograph (Unsplash)',
    category: 'Research',
    region: 'Global',
    related_lesson_slug: 'introduction-to-rheology-polymer-melts',
    related_subject_slug: 'polymer-rheology',
    published_at: '2026-12-08T02:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '8 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹91.60/kg', change: '0.0%', isUp: true, points: [92.5, 92.4, 91.9, 91.7, 91.6, 91.6, 91.6] },
    { name: 'Reliance Relene HDPE', price: '₹100.30/kg', change: '0.0%', isUp: true, points: [101.0, 100.8, 100.2, 100.3, 100.3, 100.3, 100.3] },
    { name: 'GAIL / HPL LLDPE', price: '₹92.90/kg', change: '0.0%', isUp: true, points: [93.9, 93.8, 93.2, 93.0, 92.9, 92.9, 92.9] },
    { name: 'Finolex / RIL PVC K-67', price: '₹80.80/kg', change: '0.0%', isUp: true, points: [85.9, 85.9, 80.9, 80.8, 80.8, 80.8, 80.8] },
    { name: 'Relpet / IVL Dhunseri PET', price: '₹104.50/kg', change: '0.0%', isUp: true, points: [103.2, 103.3, 102.9, 104.2, 104.5, 104.5, 104.5] },
    { name: 'SABIC Lexan PC', price: '₹228.00/kg', change: '0.0%', isUp: true, points: [228.5, 228.4, 228.1, 228.0, 228.0, 228.0, 228.0] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [259.0, 259.0, 259.0, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.00/kg', change: '0.0%', isUp: true, points: [150.5, 150.4, 150.2, 150.1, 150.0, 150.0, 150.0] },
    { name: 'Circular rPET Flakes', price: '₹87.60/kg', change: '0.0%', isUp: true, points: [86.5, 86.7, 86.9, 87.4, 87.6, 87.6, 87.6] },
    { name: 'Circular rHDPE Granules', price: '₹81.00/kg', change: '0.0%', isUp: true, points: [80.8, 80.6, 80.8, 80.9, 81.0, 81.0, 81.0] },
    { name: 'Brent Crude Oil (Tue)', price: '$89.58/bbl', change: '-0.3%', isUp: false, points: [95.4, 95.1, 92.5, 91.63, 89.89, 89.89, 89.58] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,420/ton', change: '0.0%', isUp: true, points: [3350, 3360, 3390, 3410, 3420, 3420, 3420] },
  ],
  polymerPrices: [
    { polymer: 'Polypropylene (PP)', grade: 'H030SG (Dec 8 Price Protection)', producer: 'Reliance / OPaL', price: '₹91.60', unit: '/kg', change: '0.0%', isUp: true, location: 'Hazira / Dahej' },
    { polymer: 'HDPE', grade: 'F5400 (Dec List / AMSP Active)', producer: 'Reliance / GAIL', price: '₹100.30', unit: '/kg', change: '0.0%', isUp: true, location: 'Mumbai Ex-Plant' },
    { polymer: 'LLDPE', grade: 'F2001 (Rotomould / Film)', producer: 'GAIL / RIL Benchmark', price: '₹92.90', unit: '/kg', change: '0.0%', isUp: true, location: 'Pata / Hazira' },
    { polymer: 'PVC Suspension', grade: 'K-67 (Post-Dec 4 Revision)', producer: 'Reliance / Finolex', price: '₹80.80', unit: '/kg', change: '0.0%', isUp: true, location: 'Dahej / Ratnagiri' },
    { polymer: 'PET Bottle Grade', grade: 'AS01 (Preform Restock)', producer: 'Reliance / IVL Dhunseri', price: '₹104.50', unit: '/kg', change: '0.0%', isUp: true, location: 'Silvassa / Haldia' },
    { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Nhava Sheva' },
    { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Thane' },
    { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Satnoor' },
    { polymer: 'Circular rPET', grade: 'Food-Contact Flakes (SSP)', producer: 'EPR Recyclers India', price: '₹87.60', unit: '/kg', change: '0.0%', isUp: true, location: 'Delhi NCR / Odisha' },
    { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹81.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Ahmedabad' },
  ],
  onThisDay: {
    year: '1878',
    headline: 'Birth of Eugene Cook Bingham (Dec 8, 1878) — Founder of Modern Rheology',
    body: 'Born December 8, 1878, Lafayette College chemist Eugene Cook Bingham helped coin "rheology" with Markus Reiner, proposed the Bingham plastic yield-stress constitutive model in his 1922 book Fluidity and Plasticity, and co-founded the Society of Rheology—forming the basis of polymer melt flow and extrusion science.',
  },
  executiveDigest: {
    indiaHighlight: 'Reliance activated PP Price Protection (DI & DE) effective Dec 8 after early-month PP (-₹10–13/kg) and PVC (-₹6/kg) cuts, while OPaL introduced Dec AMSP volume incentives (₹3–3.50/kg PP, ₹2.50–3/kg PE).',
    circularHighlight: 'CPCB enforces category-locked certificates on the Common EPR Portal (epr.cpcb.gov.in), while European Bioplastics 2026 places global bioplastics capacity at 7.17 Mt with India leading Korea in compostable packaging patents.',
    engineeringHighlight: 'Brent crude fell for a 4th session to ~$89.40–$89.75/bbl; globally, Plastic Energy plans a Seville expansion while Brightmark canceled Georgia, and Northwestern chemists depolymerized dyed/mixed Nylon-6.',
  },
}

async function run() {
  const blobCheck = JSON.stringify({ STORIES, MARKET_SNAPSHOT })
  if (/\b(platts|icis|s&p global|iscc|aligned|inc-5|12,000\+)\b/i.test(blobCheck)) {
    throw new Error('Blocked editorial phrase detected in Dec 8 seed data!')
  }

  console.log(`Seeding ${PUBLISH_DATE} daily updates + PolymerHub Market Snapshot...`)

  // Un-feature older days cleanly so today's featured card stays first
  const { error: unfeatErr } = await supabase
    .from('daily_updates')
    .update({ is_featured: false })
    .lt('publish_date', PUBLISH_DATE)
    .eq('is_featured', true)

  if (unfeatErr) {
    console.warn('Note: could not clear older is_featured flags:', unfeatErr.message)
  }

  const { error: delErr } = await supabase
    .from('daily_updates')
    .delete()
    .eq('publish_date', PUBLISH_DATE)

  if (delErr) {
    console.error('Error clearing existing rows for', PUBLISH_DATE, delErr)
    process.exit(1)
  }

  const { data: insertedStories, error: storyErr } = await supabase
    .from('daily_updates')
    .insert(STORIES)
    .select('id, headline, category, is_featured, related_lesson_slug')

  if (storyErr) {
    console.error('Error inserting stories:', storyErr)
    process.exit(1)
  }
  console.log(`Inserted ${insertedStories.length} published stories for ${PUBLISH_DATE}.`)

  const snapshotRow = {
    headline: `Market Snapshot Config (${PUBLISH_DATE})`,
    summary: 'DB-driven market ticker, spot prices, On This Day, and Executive Digest payload for /today.',
    full_body: JSON.stringify(MARKET_SNAPSHOT),
    source_name: 'POLYMERHUB_MARKET_SNAPSHOT_V1',
    source_url: 'https://polymerhubofindia.com/today',
    category: 'Market',
    region: 'India',
    published_at: `${PUBLISH_DATE}T00:05:00.000Z`,
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  }

  const { data: insertedSnapshot, error: snapErr } = await supabase
    .from('daily_updates')
    .insert([snapshotRow])
    .select('id, headline, source_name')

  if (snapErr) {
    console.error('Error inserting market snapshot config row:', snapErr)
    process.exit(1)
  }
  console.log('Inserted Market Snapshot row:', insertedSnapshot[0])
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
