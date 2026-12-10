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

const PUBLISH_DATE = '2026-12-07'

const STORIES = [
  {
    headline: 'Monday India Polymer Desk: Dec Producer Cuts Settle PP (-₹10–13/kg), HDPE (-₹7/kg) & PVC (-₹6/kg) as Non-Woven PP Holds',
    summary: 'Entering Monday trade on December 7, Indian processors are digesting early-December list reductions across Reliance, HMEL, and GAIL—including PP slashes of ₹10,000–₹13,000/MT, HDPE down ₹7,000/MT, LLDPE down ₹10,000/MT, and Reliance’s December 4 PVC revision of -₹6,000/MT—backed by monthly MOU/APR lifting schemes. Meanwhile, domestic PP fiber and non-woven grades maintain steady run-rates on medical, hygiene, and agro-textile year-end demand.',
    source_name: 'Plastemart, PlasticUpdates & PolymersBazaar Trade Desk',
    source_url: 'https://www.plastemart.com',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Indian Polymer Distribution & Domestic Resin Monitor',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-07T06:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Brent Crude Rebounds +1.4% to $92.97/bbl on Monday Trade After Multi-Session Slide, Re-Centering Cracker Margins',
    summary: 'On Monday, December 7, Brent crude oil futures rose roughly 1.4% toward $92.97 per barrel, recovering modestly from Friday’s $91.63/bbl settlement as traders weighed Middle East geopolitical risks against growing global supply expectations. Asian naphtha and olefin buyers are tracking whether crude stabilizes in the low-$90s band ahead of late-December monomer contract negotiations.',
    source_name: 'TradingEconomics & Energy Market Monitor',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Upstream Crude & Asian Petrochemical Feedstock Desk',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'polymer-degradation-and-stabilization',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-07T06:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'PLEXCONCIL Charts 4-Year Strategy to Double India’s Plastics Exports After Crossing $12.5 Billion in FY26',
    summary: 'After Indian plastics exporters crossed the $12.5 billion milestone in FY26 shipping across more than 200 countries, the Plastics Export Promotion Council (PLEXCONCIL) has outlined an industry roadmap aimed at doubling export volumes over the next four years. Precision mouldings, flexible BOPP/BOPET films, and engineered automotive and medical components lead the global expansion push.',
    source_name: 'PLEXCONCIL & Export Trade Monitor',
    source_url: 'https://www.plexconcil.org',
    image_url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Indian Precision Plastics Export Manufacturing Cluster',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'running-a-plastics-business-quality-compliance-bis-certification-and-export',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-07T05:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'BIS QCO Tracker: LAB Exemption Runs Until Dec 31 While Woven Sack Deadlines (IS 11652 & IS 17399) Shift to Jan 6, 2027',
    summary: 'Indian petrochemical converters and industrial packaging suppliers are navigating year-end Bureau of Indian Standards (BIS) Quality Control Order (QCO) deadlines: DCPC’s temporary suspension of the Linear Alkyl Benzene (LAB) QCO runs through December 31, 2026, while compliance dates for HDPE/PP woven cement sacks (IS 11652:2017) and laminated mail sacks (IS 17399:2020) stand extended to January 6, 2027.',
    source_name: 'Department of Chemicals & Petrochemicals (DCPC) / BIS Monitor',
    source_url: 'https://chemicals.gov.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'BIS Quality Control Order & Indian Standards Audit Desk',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-07T05:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'CPCB PWM Enforcement Accelerates IS 14534:2023 Compliance & Escalating Rigid PCR Targets Toward 60% by FY 2028–29',
    summary: 'Producers, Importers, and Brand Owners (PIBOs) face heightened scrutiny on the CPCB Common EPR Portal as legally binding Plastic Waste Management (PWM) recycled-content targets escalate from 30% toward 60% for rigid packaging by FY 2028–29 (with flexible at 20% and multilayer at 10%). Recyclers in Gujarat hubs including Vapi, Surat, and Ahmedabad are scaling AI sorting and food-grade rPET/rHDPE lines certified to IS 14534:2023.',
    source_name: 'CPCB Common EPR Portal & PWM Circularity Monitor',
    source_url: 'https://eprplastic.cpcb.gov.in',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'CPCB Common EPR Portal & Circular Polymer Recovery Line',
    category: 'Sustainability',
    region: 'India',
    related_lesson_slug: 'epr-extended-producer-responsibility-compliance-frameworks-in-india',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-07T04:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Virginia Tech Researchers Convert Waste PVC Pipes & Cards into Polyalphaolefin Engine Lubricants (Nature)',
    summary: 'Researchers led by Guoliang Liu at Virginia Tech demonstrated in Nature a three-hour chemical upcycling process that dechlorinates and converts discarded post-consumer PVC—such as plumbing pipes, window frames, and credit cards—into polyalphaolefins used in synthetic engine oils. The route solves one of plastics recycling’s hardest bottlenecks, where conventional thermal pyrolysis generates corrosive HCl.',
    source_name: 'ScienceDaily & Nature Polymer Upcycling Report',
    source_url: 'https://www.sciencedaily.com',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Catalytic Dechlorination & PVC Chemical Upcycling Lab',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'chemical-recycling-pyrolysis-depolymerization-and-solvolysis',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-07T04:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Cambridge Scales Outdoor Meter-Square Solar Reactor Converting Mixed Plastic Waste Directly Into Clean Hydrogen',
    summary: 'Expanding laboratory photoreforming breakthroughs reported in Nature Chemical Engineering, University of Cambridge scientists demonstrated an outdoor, meter-square solar panel reactor that breaks down unwashed mixed plastic waste under natural sunlight while generating hydrogen fuel. Eliminating fossil-heated thermal reactors points toward low-energy solar valorization of non-recyclable film streams.',
    source_name: 'University of Cambridge Research News',
    source_url: 'https://www.cam.ac.uk',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Solar Photoreforming Reactor for Plastic-to-Hydrogen',
    category: 'Innovation',
    region: 'Global',
    related_lesson_slug: 'advanced-chemical-recycling-pyrolysis-and-solvolysis-pathways',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-07T03:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Low-Energy Solvent Depolymerization Unlocks Closed-Loop Optical Recycling for Acrylic (PMMA) Glazing',
    summary: 'Building on Nature Communications findings, University of Bath chemists are scaling a mild, solvent-based chemical depolymerization pathway for polymethyl methacrylate (PMMA) acrylic glazing and medical housings. Bypassing 400°C thermal pyrolysis prevents discoloration and oligomer charring, recovering optical-grade methyl methacrylate monomer across repeated cycles.',
    source_name: 'University of Bath Materials Chemistry Brief',
    source_url: 'https://www.bath.ac.uk',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Closed-Loop Solvent Depolymerization of PMMA Acrylics',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'depolymerization-technologies-hydrolysis-methanolysis-glycolysis',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-07T03:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Monday Polymer Milestone: On 7 Dec 1909, Leo Baekeland Patented Bakelite — Launching Synthetic Thermosets',
    summary: 'On December 7, 1909, Belgian-American chemist Leo Hendrik Baekeland was granted U.S. Patent No. 942,699 for Bakelite, the world’s first fully synthetic plastic formed by step-growth polycondensation of phenol and formaldehyde. Cured irreversibly under heat and pressure into a rigid, electrically insulating thermoset network, Bakelite anchored modern compression and transfer moulding.',
    source_name: 'American Chemical Society (ACS) National Historic Chemical Landmarks',
    source_url: 'https://www.acs.org/education/whatischemistry/landmarks/bakelite.html',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Bakelite Phenolic Thermoset Patent Milestone (Dec 7, 1909)',
    category: 'Research',
    region: 'Global',
    related_lesson_slug: 'compression-and-transfer-moulding-for-thermosets',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-07T02:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '7 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹91.60/kg', change: '0.0%', isUp: true, points: [92.8, 92.5, 92.4, 91.9, 91.7, 91.6, 91.6] },
    { name: 'Reliance Relene HDPE', price: '₹100.30/kg', change: '0.0%', isUp: true, points: [101.2, 101.0, 100.8, 100.2, 100.3, 100.3, 100.3] },
    { name: 'GAIL / HPL LLDPE', price: '₹92.90/kg', change: '0.0%', isUp: true, points: [94.2, 93.9, 93.8, 93.2, 93.0, 92.9, 92.9] },
    { name: 'Finolex / RIL PVC K-67', price: '₹80.80/kg', change: '-0.1%', isUp: false, points: [85.9, 85.9, 85.9, 80.9, 80.8, 80.8, 80.8] },
    { name: 'Relpet / IVL Dhunseri PET', price: '₹104.50/kg', change: '+0.2%', isUp: true, points: [103.1, 103.2, 103.3, 102.9, 104.2, 104.5, 104.5] },
    { name: 'SABIC Lexan PC', price: '₹228.00/kg', change: '0.0%', isUp: true, points: [228.6, 228.5, 228.4, 228.1, 228.0, 228.0, 228.0] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [259.0, 259.0, 259.0, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.00/kg', change: '-0.1%', isUp: false, points: [150.6, 150.5, 150.4, 150.2, 150.1, 150.0, 150.0] },
    { name: 'Circular rPET Flakes', price: '₹87.60/kg', change: '+0.2%', isUp: true, points: [86.4, 86.5, 86.7, 86.9, 87.4, 87.6, 87.6] },
    { name: 'Circular rHDPE Granules', price: '₹81.00/kg', change: '+0.1%', isUp: true, points: [80.9, 80.8, 80.6, 80.8, 80.9, 81.0, 81.0] },
    { name: 'Brent Crude Oil (Mon)', price: '$92.97/bbl', change: '+1.4%', isUp: true, points: [96.0, 95.4, 95.1, 92.5, 91.63, 91.63, 92.97] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,420/ton', change: '+0.2%', isUp: true, points: [3340, 3350, 3360, 3390, 3410, 3420, 3420] },
  ],
  polymerPrices: [
    { polymer: 'Polypropylene (PP)', grade: 'H030SG (Raffia Dec Settling)', producer: 'Reliance / HMEL', price: '₹91.60', unit: '/kg', change: '0.0%', isUp: true, location: 'Hazira / Bathinda' },
    { polymer: 'HDPE', grade: 'F5400 (Resilient Film)', producer: 'Reliance / GAIL', price: '₹100.30', unit: '/kg', change: '0.0%', isUp: true, location: 'Mumbai Ex-Plant' },
    { polymer: 'LLDPE', grade: 'F2001 (Rotomould / Film)', producer: 'GAIL / RIL Benchmark', price: '₹92.90', unit: '/kg', change: '0.0%', isUp: true, location: 'Pata / Hazira' },
    { polymer: 'PVC Suspension', grade: 'K-67 (Post-Dec 4 Revision)', producer: 'Reliance / Finolex', price: '₹80.80', unit: '/kg', change: '-0.1%', isUp: false, location: 'Dahej / Ratnagiri' },
    { polymer: 'PET Bottle Grade', grade: 'AS01 (Firm Preform Restock)', producer: 'Reliance / IVL Dhunseri', price: '₹104.50', unit: '/kg', change: '+0.2%', isUp: true, location: 'Silvassa / Haldia' },
    { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Nhava Sheva' },
    { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Thane' },
    { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.00', unit: '/kg', change: '-0.1%', isUp: false, location: 'Satnoor' },
    { polymer: 'Circular rPET', grade: 'Food-Contact Flakes (SSP)', producer: 'EPR Recyclers India', price: '₹87.60', unit: '/kg', change: '+0.2%', isUp: true, location: 'Delhi NCR / Odisha' },
    { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹81.00', unit: '/kg', change: '+0.1%', isUp: true, location: 'Ahmedabad' },
  ],
  onThisDay: {
    year: '1909',
    headline: 'Leo Baekeland Patented Bakelite (U.S. Patent 942,699) — First Fully Synthetic Plastic',
    body: 'On December 7, 1909, Belgian-American chemist Leo Hendrik Baekeland was granted U.S. Patent No. 942,699 for Bakelite, polymerized via phenol-formaldehyde condensation. Unlike semi-synthetic cellulose plastics (Parkesine, Celluloid), Bakelite cross-linked under heat and pressure into a non-melting thermoset resin—transforming electrical insulation and launching industrial compression moulding.',
  },
  executiveDigest: {
    indiaHighlight: 'Reliance, HMEL & GAIL early-December list cuts (PP -₹10 to -₹13/kg, HDPE -₹7/kg, LLDPE -₹10/kg, RIL Dec 4 PVC -₹6/kg) frame Monday trade as non-woven PP demand and PLEXCONCIL’s $12.5B+ export push hold steady.',
    circularHighlight: 'CPCB PWM mandates drive IS 14534:2023 compliance and 30%–60% rigid PCR trajectories by FY 2028–29, while BIS kept LAB exempt until Dec 31 and shifted woven sack QCOs to Jan 6, 2027.',
    engineeringHighlight: 'Brent crude rebounded +1.4% to $92.97/bbl on Dec 7; globally, Virginia Tech upcycled waste PVC into engine-oil lubricants (Nature) while Cambridge scaled outdoor solar plastic-to-H2.',
  },
}

async function run() {
  console.log(`Seeding ${PUBLISH_DATE} daily updates + PolymerHub Market Snapshot...`)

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
