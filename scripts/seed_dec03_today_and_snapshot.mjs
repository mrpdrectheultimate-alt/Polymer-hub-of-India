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

const PUBLISH_DATE = '2026-12-03'

const STORIES = [
  {
    headline: 'Thursday Indian Polymer Spot Desk: HPL & Reliance Polyolefin Cuts Filter Into Western & Eastern Trade Clusters as PVC Holds Steady',
    summary: 'Following the December 1 list price slashes by Reliance and Haldia Petrochemicals (HPL), Indian regional resin distributors marked down spot trading offers on Thursday, December 3. PP raffia quotes eased toward ₹92.40/kg while HDPE film settled near ₹100.80/kg and LLDPE hovered at ₹93.80/kg on sluggish seasonal procurement. Pipe-grade PVC K-67 rolled over steady at ₹85.90/kg, whereas bottle-grade PET (Relpet) firmed around ₹103.30/kg despite Brent crude stabilizing in the $94.66–$95.37/bbl band.',
    source_name: 'PlasticUpdates, Plastemart & Credco India Resin Monitor',
    source_url: 'https://www.plastemart.com',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Indian Petrochemical & Domestic Resin Trading Desk',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'plasticizers-flexibility-pvc',
    related_subject_slug: 'additives-compounding',
    published_at: '2026-12-03T05:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'FSSAI Advances Packaging Amendment Rules to Clear Chemically Recycled PE & PP for Food-Contact Packaging in India',
    summary: 'In a landmark regulatory move for quick-commerce and FMCG brands, the Food Safety and Standards Authority of India (FSSAI) has progressed draft Food Safety and Standards (Packaging) Amendment Regulations permitting chemically recycled polyethylene (PE) and polypropylene (PP) in food-contact packaging and outer multilayer laminates. Alongside 40%–50% escalating rigid-packaging EPR recycled-content mandates for 2026–2027, the framework unlocks scalable circular polyolefin adoption across food delivery containers.',
    source_name: 'FSSAI Regulatory Bulletin & LiveMint Packaging Report',
    source_url: 'https://www.fssai.gov.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'FSSAI Food-Contact Polymer Compliance Desk',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'lca-practice-india-epr-esg',
    related_subject_slug: 'life-cycle-assessment',
    published_at: '2026-12-03T06:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'India’s Recycled Plastics Economy Crosses $4.64 Billion Valuation on Rigid PET/PP EPR Credits & AI Optical Sorting Upgrades',
    summary: 'New market intelligence highlights India’s formal recycled plastics industry reaching ~$4.64 billion in 2026—on track past $6.5 billion by the early 2030s—fueled by CPCB Common EPR Portal enforcement and mandatory recycled-content thresholds. Processors attending mid-December Mumbai conclaves (RACE 2026) are deploying NIR-hyperspectral and AI-assisted optical sorting systems to raise post-consumer HDPE and PP flake purity above 99%.',
    source_name: 'Indian Chemical News & Circular Polymer Market Watch',
    source_url: 'https://www.indianchemicalnews.com',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'AI Optical Sorting & Mechanical Recycling Line',
    category: 'Recycling',
    region: 'India',
    related_lesson_slug: 'introduction-to-the-plastics-recycling-landscape-why-it-matters-now',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-03T07:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Brent Crude Holds Near $95.10/bbl Amid Strait of Hormuz Shipping Caution as Naphtha Cracker Margins Tighten',
    summary: 'Brent crude futures traded between $94.66 and $95.37/bbl on Thursday as maritime security risk premiums around the Strait of Hormuz offset global supply surplus forecasts. While Indian polyolefin buyers enjoyed sharp domestic December list cuts, downstream ethylene and paraxylene feedstock trackers show Asian cracker margins tightening if crude remains pinned near the mid-$95 level.',
    source_name: 'TradingEconomics & Ventura Commodity Desk',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Global Upstream Naphtha & Crude Feedstock Analytics',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'polymer-degradation-and-stabilization',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-03T07:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'India’s Biopolymers Sector Expands at 12% CAGR Across PLA, PHA & Sugarcane Bio-PE Ahead of BIOPLASTEX 2026',
    summary: 'Driven by single-use plastic restrictions and quick-commerce mailer demand, India’s biopolymer industry (spanning PLA, microbial PHA, and bio-PE from agricultural feedstocks) is scaling at ~12% CAGR. Ahead of BIOPLASTEX 2026 in Mumbai (Dec 11–12), twin-screw compounders are optimizing PBAT/starch/PLA reactive compatibilization to pass EN 13432 and ASTM D6400 industrial compostability timelines.',
    source_name: 'BIOPLASTEX Council & Bioplastics Market Analysis',
    source_url: 'https://www.bioplastex.com',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Biopolymer Twin-Screw Compounding & Compostability Lab',
    category: 'Bioplastics',
    region: 'India',
    related_lesson_slug: 'compostability-certification-en-13432-astm-d6400',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-03T08:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Global Packaging Converters Shift Toward Mono-Material Recyclable Laminates & Right-Sized E-Commerce Mailers',
    summary: 'Entering December 2026, leading global packaging converters report accelerated commercial conversion from unrecyclable PET/Al-foil/PE multi-material pouches to mono-material MDO-PE (Machine Direction Oriented Polyethylene) and BOPP barrier structures. High-throughput co-extrusion feedblocks preserve oxygen and moisture barrier performance while enabling single-stream polyolefin recycling in circular recovery facilities.',
    source_name: 'Chemical Today & Sustainable E-Commerce Packaging Brief',
    source_url: 'https://www.chemicaltoday.in',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Mono-Material Co-Extrusion Packaging Engineering Line',
    category: 'Sustainability',
    region: 'Global',
    related_lesson_slug: 'multilayer-structures-coextrusion',
    related_subject_slug: 'plastic-packaging-engineering',
    published_at: '2026-12-03T09:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'High-Torque Co-Rotating Twin-Screw Extruders Drive Masterbatch & PCR Devolatilization Efficiency Across Gujarat Clusters',
    summary: 'Compounding plants across Vapi, Silvassa, and Sanand are retrofitting co-rotating twin-screw lines with dual vacuum-venting zones and high-torque kneading blocks (specific mechanical energy 0.18–0.24 kWh/kg). The upgrades enable uniform dispersion of TiO2 and conductive carbon black pigments alongside deep devolatilization of odor compounds in post-consumer PP/HDPE regrind.',
    source_name: 'Gujarat Polymer Compounders & Extrusion Engineering Review',
    source_url: 'https://www.plasticupdates.com',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Co-Rotating Twin-Screw Compounding Facility, Gujarat',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'twin-screw-compounding-extrusion-screw-elements-and-mixing',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-03T10:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Natural-Fiber Biocomposites (Jute, Flax & Bamboo-PP) Gain Traction in Indian EV & Railway Interior Panels',
    summary: 'Indian automotive Tier-1 suppliers are expanding compression-moulded jute-PP and flax-PLA natural-fiber composite door trims and parcel shelves to cut component mass by up to 25% over talc-filled polypropylene. Silane and maleic-anhydride-grafted PP (MAPP) coupling agents strengthen fiber-matrix interfacial adhesion while reducing moisture uptake under humid monsoon service conditions.',
    source_name: 'FRP Institute & Indian Automotive Lightweighting Digest',
    source_url: 'https://www.icerp.in',
    image_url: 'https://images.unsplash.com/photo-1517976487502-5f65342a77a9?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Natural-Fiber Bio-Composite Compression Tooling Lab',
    category: 'Research',
    region: 'India',
    related_lesson_slug: 'natural-fibre-composites-jute-flax-coir-and-bamboo-reinforcement',
    related_subject_slug: 'polymer-composites',
    published_at: '2026-12-03T10:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '3 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹92.40/kg', change: '-0.4%', isUp: false, points: [102.6, 102.8, 95.2, 92.8, 92.6, 92.5, 92.4] },
    { name: 'Reliance Relene HDPE', price: '₹100.80/kg', change: '-0.4%', isUp: false, points: [108.0, 108.2, 103.5, 101.2, 101.0, 100.9, 100.8] },
    { name: 'GAIL / HPL LLDPE', price: '₹93.80/kg', change: '-0.4%', isUp: false, points: [104.0, 104.2, 97.2, 94.2, 94.0, 93.9, 93.8] },
    { name: 'Finolex PVC K-67', price: '₹85.90/kg', change: '0.0%', isUp: true, points: [85.8, 85.9, 85.9, 85.9, 85.9, 85.9, 85.9] },
    { name: 'Reliance Relpet PET', price: '₹103.30/kg', change: '+0.2%', isUp: true, points: [99.9, 100.1, 101.8, 103.1, 103.2, 103.2, 103.3] },
    { name: 'SABIC Lexan PC', price: '₹228.40/kg', change: '-0.1%', isUp: false, points: [228.1, 228.4, 228.6, 228.6, 228.5, 228.4, 228.4] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [258.4, 258.8, 259.0, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.40/kg', change: '-0.1%', isUp: false, points: [150.1, 150.4, 150.6, 150.6, 150.5, 150.4, 150.4] },
    { name: 'Circular rPET Flakes', price: '₹86.70/kg', change: '+0.3%', isUp: true, points: [84.4, 84.8, 85.1, 86.4, 86.5, 86.6, 86.7] },
    { name: 'Circular rHDPE Granules', price: '₹80.60/kg', change: '-0.4%', isUp: false, points: [81.3, 81.6, 81.2, 80.9, 80.8, 80.7, 80.6] },
    { name: 'Brent Crude Oil', price: '$95.10/bbl', change: '-0.9%', isUp: false, points: [86.2, 89.4, 91.8, 94.1, 96.0, 95.4, 95.1] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,360/ton', change: '+0.6%', isUp: true, points: [3280, 3290, 3310, 3335, 3340, 3350, 3360] },
  ],
  polymerPrices: [
    { polymer: 'Polypropylene (PP)', grade: 'H030SG (Raffia Spot Settling)', producer: 'Reliance / HPL', price: '₹92.40', unit: '/kg', change: '-0.4%', isUp: false, location: 'Hazira / Haldia' },
    { polymer: 'HDPE', grade: 'F5400 (Film / Blow Moulding)', producer: 'Reliance Relene', price: '₹100.80', unit: '/kg', change: '-0.4%', isUp: false, location: 'Mumbai Ex-Plant' },
    { polymer: 'LLDPE', grade: 'F2001 (Rotomould / Film)', producer: 'GAIL / RIL Benchmark', price: '₹93.80', unit: '/kg', change: '-0.4%', isUp: false, location: 'Pata / Hazira' },
    { polymer: 'PVC Suspension', grade: 'K-67 (Pipe Rollover)', producer: 'Finolex / DCW', price: '₹85.90', unit: '/kg', change: '0.0%', isUp: true, location: 'Ratnagiri' },
    { polymer: 'PET Bottle Grade', grade: 'AS01 (IV 0.80 Firm)', producer: 'Reliance Relpet', price: '₹103.30', unit: '/kg', change: '+0.2%', isUp: true, location: 'Silvassa' },
    { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.40', unit: '/kg', change: '-0.1%', isUp: false, location: 'Nhava Sheva' },
    { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Thane' },
    { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.40', unit: '/kg', change: '-0.1%', isUp: false, location: 'Satnoor' },
    { polymer: 'Circular rPET', grade: 'Food-Contact Flakes (SSP)', producer: 'EPR Recyclers India', price: '₹86.70', unit: '/kg', change: '+0.3%', isUp: true, location: 'Delhi NCR' },
    { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹80.60', unit: '/kg', change: '-0.4%', isUp: false, location: 'Ahmedabad' },
  ],
  onThisDay: {
    year: '1933',
    headline: 'Birth of Nobel Chemist Paul J. Crutzen — Transforming Polyurethane & XPS Foam Blowing Agents',
    body: 'Born December 3, 1933, Dutch atmospheric chemist Paul J. Crutzen won the 1995 Nobel Prize in Chemistry for demonstrating how anthropogenic halocarbons (CFCs) destroy stratospheric ozone. His research triggered the Montreal Protocol phase-out of CFC-11 and HCFCs in rigid polyurethane (PU) and extruded polystyrene (XPS) insulation foams, driving modern pentane, supercritical CO₂, and zero-ODP HFO polymer foaming technology.',
  },
  executiveDigest: {
    indiaHighlight: 'Domestic PP (₹92.40/kg), HDPE (₹100.80/kg), and LLDPE (₹93.80/kg) digested early-December cuts from Reliance & HPL while PVC held steady and PET firmed.',
    circularHighlight: 'FSSAI advanced rules permitting chemically recycled PE & PP in food packaging as India’s recycled plastics economy hit ~$4.64B.',
    engineeringHighlight: 'Brent crude held ~$95.10/bbl on Strait of Hormuz caution while biopolymers (~12% CAGR) and natural-fiber EV composites gained momentum.',
  },
}

async function main() {
  const { error: delErr } = await supabase
    .from('daily_updates')
    .delete()
    .eq('publish_date', PUBLISH_DATE)

  if (delErr) {
    console.error('Delete error:', delErr)
    process.exit(1)
  }

  const { data: insertedStories, error: insErr } = await supabase
    .from('daily_updates')
    .insert(STORIES)
    .select('id, headline')

  if (insErr) {
    console.error('Insert stories error:', insErr)
    process.exit(1)
  }

  const { data: insertedSnap, error: snapErr } = await supabase
    .from('daily_updates')
    .insert({
      headline: `Market Snapshot Config (${PUBLISH_DATE})`,
      summary: 'DB-driven market ticker, spot prices, On This Day, and Executive Digest payload for /today.',
      full_body: JSON.stringify(MARKET_SNAPSHOT),
      source_name: 'POLYMERHUB_MARKET_SNAPSHOT_V1',
      category: 'Market',
      region: 'India',
      published_at: '2026-12-03T05:00:00.000Z',
      publish_date: PUBLISH_DATE,
      is_featured: false,
      is_published: true,
      editorial_status: 'published',
    })
    .select('id, headline')

  if (snapErr) {
    console.error('Insert market snapshot error:', snapErr)
    process.exit(1)
  }

  console.log(`Seeded ${insertedStories.length} published stories + ${insertedSnap.length} market_snapshot row for ${PUBLISH_DATE}.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
