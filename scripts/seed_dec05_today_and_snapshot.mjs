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

const PUBLISH_DATE = '2026-12-05'

const STORIES = [
  {
    headline: 'Weekend Polymer Spot Desk: Bottle-Grade PET Rallies +₹3/kg While Indian PP & PVC Hold Early-December Cuts',
    summary: 'Bucking early-December downward revisions across Reliance PP (-₹10,000 to -₹13,000/MT), LLDPE (-₹10,000/MT), and PVC (-₹6,000/MT), bottle-grade PET (Relpet & IVL Dhunseri) opened the December 5 weekend up roughly ₹3/kg toward ₹104.20/kg on steady beverage and pharmaceutical preform restocking. Meanwhile, PP raffia settled near ₹91.70/kg, PVC K-67 hovered at ₹80.80/kg, and resilient HDPE film demand kept domestic plant run-rates steady around ₹100.30/kg.',
    source_name: 'PolymersBazaar, Plastemart & Domestic Converter Desk',
    source_url: 'https://www.plastemart.com',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Indian Polymer Distribution & Bottle-Preform Desk',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'plasticizers-flexibility-pvc',
    related_subject_slug: 'additives-compounding',
    published_at: '2026-12-05T04:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Brent Crude Closes Weekly Session at $91.63/bbl Into Weekend, Widening Naphtha-to-Polymer Spread Relief',
    summary: 'Heading into the December 5 weekend, Brent crude futures settled Friday’s session down 1.4% at $91.63/bbl—nearly $3.50 below mid-week peaks—on rising US domestic crude output and 2027 global supply surplus forecasts. Softer crude benchmarks help stabilize Asian steam cracker margins and alleviate upward feedstock pressure on ethylene, propylene, and purified terephthalic acid (PTA) imports.',
    source_name: 'TradingEconomics & Reuters Energy Desk',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Global Upstream Crude & Feedstock Settlement Tracker',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'polymer-degradation-and-stabilization',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-05T05:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'BIS QCO Enforcement Tightens Around IS 10951 Polypropylene Resins While Woven Sack Deadlines Transition Into 2027',
    summary: 'Indian compounders and woven-sack processors are navigating tiered Bureau of Indian Standards (BIS) Quality Control Order (QCO) enforcement across feedstock resins—including IS 10951 polypropylene moulding and extrusion grades—alongside targeted 2027 compliance extensions for downstream HDPE/PP laminated sacks and recycled-content allowances. DPIIT’s 180-day Bill-of-Lading window protects pre-ordered certified resin imports from port detention.',
    source_name: 'Department of Chemicals & Petrochemicals (DCPC) / BIS Monitor',
    source_url: 'https://chemicals.gov.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'BIS Quality Control Order & Indian Standards Audit Desk',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-05T05:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'IVL Dhunseri & Bottling Partners Scale Indian Food-Grade rPET Plants Ahead of 40%–60% PWM Rigid Mandates',
    summary: 'Joint-venture expansions by IVL Dhunseri Petrochem Industries and beverage bottling partners across Kathua (Jammu & Kashmir) and Khurdha (Odisha) are adding dedicated solid-state polycondensation (SSP) rPET capacity to convert post-consumer bottles back into high-IV food-contact preforms. The buildout directly serves India’s Plastic Waste Management step-up from 30% to 40% rigid recycled content in 2026–27 toward 60% by 2028–29.',
    source_name: 'ICIS & Indian Beverage Packaging Circularity Watch',
    source_url: 'https://www.icis.com',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Closed-Loop Bottle-to-Bottle rPET Recycling Infrastructure',
    category: 'Recycling',
    region: 'India',
    related_lesson_slug: 'introduction-to-mechanical-and-chemical-recycling',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-05T06:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Indian Biaxially Oriented Packaging Leaders Expand High-Width BOPET & BOPP Film Lines for Barrier FMCG Growth',
    summary: 'Domestic flexible packaging majors including Dhunseri Ventures are pressing ahead with brownfield and greenfield BOPP and BOPET film extrusion lines engineered for high-speed metallizing and oxygen-barrier coatings. Modern simultaneous tenter-frame stretching profiles reduce gauge variation below 1.5% across 8.7-meter web widths while preparing mono-material recyclable laminate architectures for quick-commerce FMCG snacks.',
    source_name: 'ICIS Flexible Films & Converting Engineering Desk',
    source_url: 'https://www.plastic4trade.com',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Biaxially Oriented BOPP / BOPET Tenter-Frame Film Line',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'extrusion-process-screw-design-and-die-types',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-05T07:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'FSSAI Food-Contact Recycled Polyolefin Framework Unlocks Outer-Layer Multilayer & Monomer-Route Adoption',
    summary: 'Technical teams across Indian FMCG brand owners are reviewing barrier-layer migration protocols after FSSAI draft amendments cleared pathways for chemically recycled PE and PP via depolymerized monomers alongside post-consumer resin in outermost multilayer laminate skins. Combining functional EVOH or virgin inner heat-seal plies prevents non-intentionally added substances (NIAS) from migrating into packaged food.',
    source_name: 'Sustainability MEA & FSSAI Packaging Technical Review',
    source_url: 'https://www.fssai.gov.in',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Food-Contact Barrier Laminate & NIAS Migration Verification',
    category: 'Sustainability',
    region: 'India',
    related_lesson_slug: 'packaging-design-for-sustainability-mono-materials-and-recyclable-structures',
    related_subject_slug: 'plastic-packaging-engineering',
    published_at: '2026-12-05T08:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Mumbai RACE 2026 Countdown Highlights AI Optical Flake Sorters & High-Degassing Twin-Screw PCR Extruders',
    summary: 'Ahead of mid-December’s Recycling And Compounding Expo (RACE 2026) at Bombay Exhibition Centre, equipment builders are demonstrating NIR-optical flake sorters paired with high-L/D twin-screw devolatilization extruders. Removing residual printing inks, adhesives, and moisture volatiles enables post-consumer PP and HDPE compounds to match prime injection-moulding aesthetics.',
    source_name: 'USEON Extrusion & RACE 2026 Pre-Show Brief',
    source_url: 'https://www.polymerupdate.com',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'High-Torque Twin-Screw Compounding & Devolatilization System',
    category: 'Innovation',
    region: 'India',
    related_lesson_slug: 'twin-screw-compounding-extrusion-screw-elements-and-mixing',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-05T08:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Nobel Week Materials Spotlight: Reactive Compatibilizers & Bio-Polyester Blends Advance Compostable Films',
    summary: 'As global chemistry researchers gather ahead of December’s Nobel Week symposia on functional macromolecular architectures, Indian bio-compounders are tuning chain-extender epoxies and reactive peroxide compatibilizers in PLA/PBAT blown films. Improved melt strength solves bubble instability on conventional LDPE blown-film dies while maintaining ASTM D6400 compostability timelines.',
    source_name: 'ACS Macromolecules & Bio-Polyester Compounding Digest',
    source_url: 'https://pubs.acs.org',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'PLA / PBAT Reactive Compatibilized Blown Film Extrusion',
    category: 'Bioplastics',
    region: 'Global',
    related_lesson_slug: 'polylactic-acid-pla-synthesis-properties-and-commercial-reality',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-05T09:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '5 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹91.70/kg', change: '-0.2%', isUp: false, points: [95.2, 92.8, 92.6, 92.5, 92.4, 91.9, 91.7] },
    { name: 'Reliance Relene HDPE', price: '₹100.30/kg', change: '+0.1%', isUp: true, points: [103.5, 101.2, 101.0, 100.9, 100.8, 100.2, 100.3] },
    { name: 'GAIL / HPL LLDPE', price: '₹93.00/kg', change: '-0.2%', isUp: false, points: [97.2, 94.2, 94.0, 93.9, 93.8, 93.2, 93.0] },
    { name: 'Finolex / RIL PVC K-67', price: '₹80.80/kg', change: '-0.1%', isUp: false, points: [85.9, 85.9, 85.9, 85.9, 85.9, 80.9, 80.8] },
    { name: 'Relpet / IVL Dhunseri PET', price: '₹104.20/kg', change: '+1.3%', isUp: true, points: [101.8, 103.1, 103.2, 103.2, 103.3, 102.9, 104.2] },
    { name: 'SABIC Lexan PC', price: '₹228.00/kg', change: '0.0%', isUp: true, points: [228.6, 228.6, 228.5, 228.4, 228.4, 228.1, 228.0] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [259.0, 259.0, 259.0, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.10/kg', change: '-0.1%', isUp: false, points: [150.6, 150.6, 150.5, 150.4, 150.4, 150.2, 150.1] },
    { name: 'Circular rPET Flakes', price: '₹87.40/kg', change: '+0.6%', isUp: true, points: [85.1, 86.4, 86.5, 86.6, 86.7, 86.9, 87.4] },
    { name: 'Circular rHDPE Granules', price: '₹80.90/kg', change: '+0.1%', isUp: true, points: [81.2, 80.9, 80.8, 80.7, 80.6, 80.8, 80.9] },
    { name: 'Brent Crude Oil (Fri Close)', price: '$91.63/bbl', change: '-0.9%', isUp: false, points: [91.8, 94.1, 96.0, 95.4, 95.1, 92.5, 91.63] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,410/ton', change: '+0.6%', isUp: true, points: [3310, 3335, 3340, 3350, 3360, 3390, 3410] },
  ],
  polymerPrices: [
    { polymer: 'Polypropylene (PP)', grade: 'H030SG (Raffia Weekend)', producer: 'Reliance / HPL', price: '₹91.70', unit: '/kg', change: '-0.2%', isUp: false, location: 'Hazira / Haldia' },
    { polymer: 'HDPE', grade: 'F5400 (Resilient Film)', producer: 'Reliance Relene', price: '₹100.30', unit: '/kg', change: '+0.1%', isUp: true, location: 'Mumbai Ex-Plant' },
    { polymer: 'LLDPE', grade: 'F2001 (Rotomould / Film)', producer: 'GAIL / RIL Benchmark', price: '₹93.00', unit: '/kg', change: '-0.2%', isUp: false, location: 'Pata / Hazira' },
    { polymer: 'PVC Suspension', grade: 'K-67 (Pipe Spot Range)', producer: 'Reliance / Finolex', price: '₹80.80', unit: '/kg', change: '-0.1%', isUp: false, location: 'Ratnagiri / Dahej' },
    { polymer: 'PET Bottle Grade', grade: 'AS01 (+₹3/kg Hike Firm)', producer: 'Reliance / IVL Dhunseri', price: '₹104.20', unit: '/kg', change: '+1.3%', isUp: true, location: 'Silvassa / Haldia' },
    { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Nhava Sheva' },
    { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Thane' },
    { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.10', unit: '/kg', change: '-0.1%', isUp: false, location: 'Satnoor' },
    { polymer: 'Circular rPET', grade: 'Food-Contact Flakes (SSP)', producer: 'EPR Recyclers India', price: '₹87.40', unit: '/kg', change: '+0.6%', isUp: true, location: 'Delhi NCR / Odisha' },
    { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹80.90', unit: '/kg', change: '+0.1%', isUp: true, location: 'Ahmedabad' },
  ],
  onThisDay: {
    year: '1846',
    headline: 'Christian Friedrich Schönbein Patents Nitrocellulose — Precursor to Early Commercial Plastics',
    body: 'On December 5, 1846, German-Swiss chemist Christian Friedrich Schönbein patented his synthesis of nitrated cellulose ("guncotton"). By modifying plant-derived cellulose macromolecules with nitric-sulfuric acid esterification, Schönbein laid the chemical foundation for Alexander Parkes’ Parkesine (1862) and John Wesley Hyatt’s Celluloid (1870) — launching the age of industrial thermoplastics.',
  },
  executiveDigest: {
    indiaHighlight: 'Bottle-grade PET bucked polyolefin weakness, climbing toward ₹104.20/kg (+1.3%) after IVL Dhunseri & Reliance ₹3/kg hikes as PP (₹91.70/kg) and PVC (₹80.80/kg) stayed soft.',
    circularHighlight: 'IVL Dhunseri & bottling partners expanded Indian food-grade rPET capacity ahead of 40%–60% PWM targets while BIS IS 10951 & woven-sack transitions stayed in focus.',
    engineeringHighlight: 'Brent crude closed Friday at $91.63/bbl (-0.9%) as RACE 2026 Mumbai previewed AI optical flake sorting and high-degassing twin-screw compounding.',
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
      published_at: '2026-12-05T04:00:00.000Z',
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
