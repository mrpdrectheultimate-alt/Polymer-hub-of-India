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

const PUBLISH_DATE = '2026-12-06'

const STORIES = [
  {
    headline: 'Saudi Aramco Cuts January Asian Crude Prices After Brent Settles at $91.63/bbl, Easing Polymer Naphtha Costs',
    summary: 'Following Friday’s Brent crude settlement at $91.63/bbl—pulling back from late-November highs on rising US inventories and recovering Gulf export flows—Saudi Aramco announced official January selling price (OSP) cuts for Asian buyers. Lower landed crude and heavy naphtha benchmarks offer margin relief for Asian steam crackers supplying ethylene, propylene, and PTA ahead of Monday’s trading open.',
    source_name: 'Reuters Energy, TradingEconomics & Asian Petchem Desk',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Global Upstream Crude & Asian Naphtha Feedstock Desk',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-06T04:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Plast Asia Central in Raipur Spotlights Tier-II Agricultural Pipe, Woven Sack & MSME Machinery Demand',
    summary: 'Polymer processors and extrusion machinery builders across Chhattisgarh and Central India are spotlighting HDPE irrigation pipes, PVC agricultural conduits, and PP woven-sack lines at regional Raipur industry showcases. Tier-II converters are prioritizing screw-geometry upgrades and scrap granulators to protect margins following early-December domestic resin price adjustments.',
    source_name: 'Regional Plastics Cluster & Processing Machinery Watch',
    source_url: 'https://www.plastasia.in',
    image_url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Regional Pipe Extrusion & MSME Polymer Processing Hub',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'extrusion-process-screw-design-and-die-types',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-06T05:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'India’s Waste Tyre EPR Multipliers Steer Reclaimers Toward Recovered Carbon Black (rCB) & ISRPL Elastomers',
    summary: 'CPCB’s Waste Tyre Extended Producer Responsibility (EPR) weighting factors continue shifting capital away from basic pyrolysis oil toward refined recovered carbon black (rCB) and high-grade reclaimed rubber. Simultaneously, steady off-take of Indian Synthetic Rubber Pvt. Ltd. (ISRPL) E-SBR (1500/1502/1712) and polybutadiene grades supports domestic tyre-tread and industrial belt compounding.',
    source_name: 'CPCB Waste Tyre EPR Portal & Indian Elastomer Desk',
    source_url: 'https://www.cpcb.nic.in',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Synthetic Elastomer Compounding & rCB Circularity',
    category: 'Sustainability',
    region: 'India',
    related_lesson_slug: 'rubber-compounding-fillers-carbon-black-and-additives',
    related_subject_slug: 'rubber-technology',
    published_at: '2026-12-06T05:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'PWM Packaging QR/Barcode Traceability & 40% Rigid PCR Readiness Tighten Audits Into Early 2027',
    summary: 'Indian FMCG brand owners and PIBOs are auditing SKU-level QR/barcode markings alongside CPCB Category IV/V compostable certifications as quarterly Plastic Waste Management (PWM) filings tighten. Supply teams are locking in food- and non-food rPET/rHDPE contracts to bridge FY 2026–27 40% rigid PCR compliance targets without triggering EPR shortfall penalties.',
    source_name: 'CPCB Centralized EPR Compliance Review',
    source_url: 'https://eprplastic.cpcb.gov.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Digital PWM Packaging Traceability & EPR Audit Trail',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'lca-practice-india-epr-esg',
    related_subject_slug: 'life-cycle-assessment',
    published_at: '2026-12-06T06:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Thermally Conductive PA6, PBT & PPS Compounds Accelerate 800V EV Battery Cooling Plate Lightweighting',
    summary: 'Automotive tier-ones are replacing heavy stamped aluminum chill plates with injection-moulded PA6, PA66, PBT, and PPS compounds loaded at 30–60 wt.% boron nitride or ceramic fillers achieving 3–10 W/mK through-plane conductivity. Parallel adoption of dielectric fluoropolymer enclosures enables direct cell immersion cooling while keeping packs inside optimal 15°C–45°C safety limits.',
    source_name: 'Custom Market Insights & EV Polymer Engineering Review',
    source_url: 'https://www.mdpi.com',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'High-Thermal-Conductivity EV Battery Module Moulding',
    category: 'Innovation',
    region: 'Global',
    related_lesson_slug: 'injection-moulding-process-parameters-and-defects',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-06T07:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Sunday Polymer Milestone: Born 6 Dec 1920, Lord George Porter’s Flash Photolysis Drives Modern UV Stabilizer Kinetics',
    summary: 'Polymer photochemists remember Nobel laureate Lord George Porter—born December 6, 1920—whose 1967 Nobel-winning flash photolysis technique enabled direct observation of transient triplet excited states and free radicals. Modern outdoor PP, HDPE, and PVC formulations still rely on these radical-scavenging kinetic benchmarks when tuning HALS and benzotriazole UV absorber packages.',
    source_name: 'Nobel Chemistry Archives & Polymer Photophysics Brief',
    source_url: 'https://www.nobelprize.org',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Flash Photolysis & Excited-State Polymer UV Stabilization',
    category: 'Research',
    region: 'Global',
    related_lesson_slug: 'polymer-degradation-and-stabilization',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-06T08:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Bio-Based Phase-Change Matrices & Asian PBAT/PBS Expansions Redefine Sustainable Thermal Packaging',
    summary: 'Although global bioplastics represent roughly 1.7% of ~431 million tonnes of total plastics output amid uneven European policy clarity, Asian PBAT and PBS lines continue scaling rapidly. Concurrently, plant-oil fatty acid bio-PCMs encapsulated in conductive polymer shells are emerging as green passive thermal buffers for cold-chain pharma and battery packs.',
    source_name: 'European Bioplastics & IDTechEx Materials Outlook',
    source_url: 'https://www.european-bioplastics.org',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Bio-Polyester Compounding & Bio-PCM Thermal Matrix R&D',
    category: 'Bioplastics',
    region: 'Global',
    related_lesson_slug: 'polylactic-acid-pla-synthesis-properties-and-commercial-reality',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-06T08:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Closed-Loop Polyolefin Recyclers Deploy Supercritical Odor Stripping & In-Line Rheology for Auto Cabin Parts',
    summary: 'European and Asian post-consumer PP/ABS compounders are integrating twin-screw steam/supercritical devolatilization with real-time on-die melt-flow index (MFI) sensors. Stripping residual terpenes and low-molecular-weight VOCs allows recycled polyolefins to pass stringent automotive VDA 278 interior fogging and odor specifications without virgin over-blending.',
    source_name: 'Plastics Recycling Engineering & Automotive OEM Brief',
    source_url: 'https://www.plasticstoday.com',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Devolatilized Post-Consumer PP/ABS Compounding Line',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'introduction-to-mechanical-and-chemical-recycling',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-06T09:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '6 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹91.60/kg', change: '-0.1%', isUp: false, points: [92.8, 92.6, 92.5, 92.4, 91.9, 91.7, 91.6] },
    { name: 'Reliance Relene HDPE', price: '₹100.30/kg', change: '0.0%', isUp: true, points: [101.2, 101.0, 100.9, 100.8, 100.2, 100.3, 100.3] },
    { name: 'GAIL / HPL LLDPE', price: '₹92.90/kg', change: '-0.1%', isUp: false, points: [94.2, 94.0, 93.9, 93.8, 93.2, 93.0, 92.9] },
    { name: 'Finolex / RIL PVC K-67', price: '₹80.80/kg', change: '0.0%', isUp: true, points: [85.9, 85.9, 85.9, 85.9, 80.9, 80.8, 80.8] },
    { name: 'Relpet / IVL Dhunseri PET', price: '₹104.50/kg', change: '+0.3%', isUp: true, points: [103.1, 103.2, 103.2, 103.3, 102.9, 104.2, 104.5] },
    { name: 'SABIC Lexan PC', price: '₹228.00/kg', change: '0.0%', isUp: true, points: [228.6, 228.5, 228.4, 228.4, 228.1, 228.0, 228.0] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [259.0, 259.0, 259.0, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.00/kg', change: '-0.1%', isUp: false, points: [150.6, 150.5, 150.4, 150.4, 150.2, 150.1, 150.0] },
    { name: 'Circular rPET Flakes', price: '₹87.60/kg', change: '+0.2%', isUp: true, points: [86.4, 86.5, 86.6, 86.7, 86.9, 87.4, 87.6] },
    { name: 'Circular rHDPE Granules', price: '₹81.00/kg', change: '+0.1%', isUp: true, points: [80.9, 80.8, 80.7, 80.6, 80.8, 80.9, 81.0] },
    { name: 'Brent Crude Oil (Wknd)', price: '$91.63/bbl', change: '0.0%', isUp: true, points: [94.1, 96.0, 95.4, 95.1, 92.5, 91.63, 91.63] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,420/ton', change: '+0.3%', isUp: true, points: [3335, 3340, 3350, 3360, 3390, 3410, 3420] },
  ],
  onThisDay: {
    year: '1920',
    title: 'Birth of Nobel Chemist Lord George Porter — Pioneer of Flash Photolysis',
    desc: 'Born December 6, 1920, George Porter won the 1967 Nobel Prize in Chemistry for flash photolysis, enabling microsecond/nanosecond study of excited states and free-radical kinetics still fundamental to polymer UV degradation and HALS stabilization science.',
  },
  executiveDigest: {
    headline: 'Aramco January Crude Price Cut Anchors Feedstock Calm While PET, rPET & Waste Tyre EPR Stay Firm',
    bullets: [
      'Upstream Relief: Saudi Aramco trimmed January Asian crude OSPs after Brent settled Friday at $91.63/bbl, keeping monomer and naphtha sentiment soft into Monday open.',
      'India Polymers & Elastomers: Bottle-grade PET (₹104.50/kg) and circular rPET flakes (₹87.60/kg) hold firm weekend bids; PP (₹91.60) and PVC K-67 (₹80.80) consolidate December producer cuts while ISRPL elastomers and rCB align with Waste Tyre EPR multipliers.',
      'Engineering & Compliance: 800V EV battery cooling plates drive 3–10 W/mK conductive PA6/PBT/PPS compounding alongside CPCB PWM QR/barcode traceability audits.',
    ],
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
    summary: JSON.stringify(MARKET_SNAPSHOT),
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
