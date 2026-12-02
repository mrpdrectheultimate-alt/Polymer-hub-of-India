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

const PUBLISH_DATE = '2026-12-02'

const STORIES = [
  {
    headline: 'December Plant-Gate Price Revision: Reliance Slashes PP by ₹10–13/kg, LLDPE by ₹10/kg & HDPE by ₹7/kg While Raising RELPET by ₹3/kg',
    summary: 'Effective December 1–2, 2026, Reliance Industries Limited (RIL) implemented sweeping domestic polymer list price revisions alongside withdrawing prior month-end price protection and incentive schemes. Domestic PP Film & Fibre was cut by ₹13/kg and PP Injection Moulding by ₹11/kg, while LLDPE dropped ₹10/kg and HDPE declined ₹7/kg; LDPE extrusion-coating grades fell up to ₹25/kg. Conversely, bottle-grade RELPET rose by ₹3/kg and PVC rolled over unchanged, even as upstream Brent crude surged past $96.00/bbl on Middle East shipping tensions.',
    source_name: 'Plastemart Circulars & Indian Petrochem Trade Desk',
    source_url: 'https://www.plastemart.com',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Indian Petrochemical & Domestic Resin Pricing Desk',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'non-newtonian-rheology-power-law-and-carreau-models',
    related_subject_slug: 'polymer-rheology',
    published_at: '2026-12-02T05:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'CPCB Common EPR Portal Enforces Binding Recycled Content & IS 14534:2023 Compliance Under PWM Amendment Rules 2026',
    summary: 'Under the Plastic Waste Management (Amendment) Rules, 2026 (G.S.R. 237(E)) and the unified CPCB Common EPR Portal, Producers, Importers, and Brand Owners (PIBOs) face strict compliance audits on legally binding minimum recycled plastic content across Category I rigid PET, HDPE, and PP packaging. Registered processors and auditors must verify IS 14534:2023 recycled-percentage labelling and FSSAI food-contact clearances ahead of annual reconciliation filings.',
    source_name: 'Central Pollution Control Board (CPCB) & MoEFCC',
    source_url: 'https://cpcb.gov.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'CPCB Unified Plastic EPR Compliance Directorate',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'environmental-product-declaration-generation-and-verification',
    related_subject_slug: 'life-cycle-assessment',
    published_at: '2026-12-02T06:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Food-Grade rPET Super-Cleaning Demand Accelerates as Beverage Brand Owners Target 70% Category-I EPR Recycling Benchmarks',
    summary: 'As RELPET virgin PET prices firmed by ₹3/kg at the start of December alongside strict Category-I EPR mandates, Indian beverage bottlers and sheet thermoformers stepped up procurement of FSSAI-compliant bottle-to-bottle rPET pellets. Solid-state polycondensation (SSP) super-cleaning lines maintain intrinsic viscosity (IV 0.78–0.82 dL/g) while stripping volatile contaminants below challenge-test migration thresholds.',
    source_name: 'Circular Polymer Recycling Monitor & Indian Packaging Digest',
    source_url: 'https://www.polymerupdate.com',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Food-Contact rPET SSP Decontamination & Bottling Cluster',
    category: 'Recycling',
    region: 'India',
    related_lesson_slug: 'food-contact-rpet-super-cleaning-challenge-testing-and-regulatory-evaluation',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-02T07:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Brent Crude Surges Above $96/bbl Amid Middle East Tanker Disruptions, Pressuring Downstream Aromatic & Polyester Margins',
    summary: 'International crude oil benchmarks jumped toward $96.00–$96.16/bbl on December 2 following heightened tanker transit risks around the Strait of Hormuz. While Indian polyolefin markets corrected downward on December 1 due to domestic inventory clearance and scheme withdrawals, petrochemical analysts warn that sustained $95+ naphtha costs will tighten cracker spreads for ethylene, propylene, and PTA-MEG polyester chains.',
    source_name: 'TradingEconomics Energy Desk & Global Commodity Alerts',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Global Upstream Naphtha & Crude Feedstock Analytics',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'flexible-barrier-packaging-co-extrusion-lamination-and-metallization',
    related_subject_slug: 'plastic-packaging-engineering',
    published_at: '2026-12-02T07:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Biodegradable PHA & Compostable Barrier Formulations Gain Momentum Ahead of BIOPLASTEX 2026 in Mumbai',
    summary: 'Indian bioplastic compounders and packaging startups are preparing next-generation polyhydroxyalkanoate (PHA) and PLA-PBAT multilayer formulations ahead of the 8th BIOPLASTEX Exhibition (Dec 11–12, Nehru Centre, Mumbai). Advances in microbial fermentation recovery and bio-based plasticizer blending improve heat deflection and moisture barrier kinetics for CPCB-certified carry bags and cold-chain food trays.',
    source_name: 'BIOPLASTEX Bioplastics Council India',
    source_url: 'https://www.bioplastex.com',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Indian Biopolymer Fermentation & Extrusion Pavilion',
    category: 'Bioplastics',
    region: 'India',
    related_lesson_slug: 'bacterial-pha-biosynthesis-fermentation-and-recovery',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-12-02T08:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Reinforced Composites & Carbon Fiber Autoclave Tooling Take Center Stage Ahead of ICERP 2026 Mumbai',
    summary: 'India’s FRP and advanced composites sector is accelerating out-of-autoclave and vacuum-assisted resin transfer moulding (RTM) adoption across wind turbine blades, railway interiors, and EV battery enclosures ahead of ICERP 2026 (Dec 14–16, NESCO Mumbai). New epoxy-anhydride cure profiles reduce void content below 1.2% while shortening thick-laminate autoclave cycle times by 22%.',
    source_name: 'FRP Institute India & Composites Engineering Bulletin',
    source_url: 'https://www.icerp.in',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'ICERP Reinforced Plastics & Aerospace Laminate Showcase',
    category: 'Innovation',
    region: 'India',
    related_lesson_slug: 'cfrp-autoclave-vacuum-consolidation-and-cure-control',
    related_subject_slug: 'polymer-composites',
    published_at: '2026-12-02T09:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'BIS Enforcement Drive Highlights HDT, Vicat Softening & Thermal QA/QC Calibration Across Indian Pipe & Electrical Labs',
    summary: 'Testing laboratories accredited under NABL and CIPET are upgrading automated Heat Deflection Temperature (ASTM D648 / ISO 75) and Vicat Softening Point (ASTM D1525) baths as domestic PVC pipe rollovers and engineering-resin QCO checks intensify in December. Consistent annealing protocols and 1.80 MPa / 0.45 MPa oil-bath ramp calibration prevent modulus drift in rigid uPVC and glass-filled PA6 qualification.',
    source_name: 'CIPET Testing & Quality Standards Review',
    source_url: 'https://www.cipet.gov.in',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Polymer Thermal Characterization & QA/QC Laboratory',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'heat-deflection-temperature-hdt-and-vicat-softening-point',
    related_subject_slug: 'polymer-testing',
    published_at: '2026-12-02T10:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Stimuli-Responsive Hydrogel Matrices Unlock Zero-Order Controlled Drug Release in Implantable Medical Polymers',
    summary: 'Biomedical polymer researchers reported new pH- and temperature-responsive cross-linked hydrogel networks engineered to eliminate initial burst release in localized oncology and ophthalmic implants. By tuning mesh size, Flory-Rehner swelling ratios, and Fickian diffusion tortuosity, the hydrogel delivers steady zero-order pharmacokinetics over 28 days while maintaining full ISO 10993 biocompatibility.',
    source_name: 'Biomedical Macromolecules & Polymer Science Research',
    source_url: 'https://www.nature.com/subjects/polymer-chemistry',
    image_url: 'https://images.unsplash.com/photo-1517976487502-5f65342a77a9?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Biomedical Hydrogel Swelling & Drug Diffusion Research Lab',
    category: 'Research',
    region: 'Global',
    related_lesson_slug: 'hydrogel-drug-delivery-diffusion-swelling-and-release-kinetics',
    related_subject_slug: 'medical-plastics',
    published_at: '2026-12-02T10:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '2 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹92.80/kg', change: '-9.7%', isUp: false, points: [102.4, 102.6, 102.8, 102.8, 95.0, 92.8, 92.8] },
    { name: 'Reliance Relene HDPE', price: '₹101.20/kg', change: '-6.5%', isUp: false, points: [107.8, 108.0, 108.2, 108.2, 103.5, 101.2, 101.2] },
    { name: 'GAIL G-Lex LLDPE', price: '₹94.20/kg', change: '-9.6%', isUp: false, points: [103.8, 104.0, 104.2, 104.2, 97.2, 94.2, 94.2] },
    { name: 'Finolex PVC K-67', price: '₹85.90/kg', change: '0.0%', isUp: true, points: [85.6, 85.8, 85.9, 85.9, 85.9, 85.9, 85.9] },
    { name: 'Reliance Relpet PET', price: '₹103.10/kg', change: '+3.0%', isUp: true, points: [99.6, 99.9, 100.1, 100.1, 101.8, 103.1, 103.1] },
    { name: 'SABIC Lexan PC', price: '₹228.60/kg', change: '0.0%', isUp: true, points: [227.5, 228.1, 228.4, 228.6, 228.6, 228.6, 228.6] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [257.8, 258.4, 258.8, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.60/kg', change: '0.0%', isUp: true, points: [149.6, 150.1, 150.4, 150.6, 150.6, 150.6, 150.6] },
    { name: 'Circular rPET Flakes', price: '₹86.40/kg', change: '+1.5%', isUp: true, points: [83.8, 84.4, 84.8, 85.1, 85.7, 86.2, 86.4] },
    { name: 'Circular rHDPE Granules', price: '₹80.90/kg', change: '-0.9%', isUp: false, points: [81.1, 81.3, 81.6, 81.6, 81.2, 81.0, 80.9] },
    { name: 'Brent Crude Oil', price: '$96.00/bbl', change: '+13.6%', isUp: true, points: [84.5, 86.2, 89.4, 91.8, 94.1, 95.6, 96.0] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,340/ton', change: '+0.9%', isUp: true, points: [3260, 3280, 3290, 3310, 3325, 3335, 3340] },
  ],
  polymerPrices: [
    { polymer: 'Polypropylene (PP)', grade: 'H030SG (Raffia / -₹10 cut)', producer: 'Reliance Repol', price: '₹92.80', unit: '/kg', change: '-9.7%', isUp: false, location: 'Hazira / Dahej' },
    { polymer: 'HDPE', grade: 'F5400 (Film / -₹7 cut)', producer: 'Reliance Relene', price: '₹101.20', unit: '/kg', change: '-6.5%', isUp: false, location: 'Mumbai Ex-Plant' },
    { polymer: 'LLDPE', grade: 'F2001 (Film / -₹10 cut)', producer: 'GAIL / RIL Benchmark', price: '₹94.20', unit: '/kg', change: '-9.6%', isUp: false, location: 'Pata / Hazira' },
    { polymer: 'PVC Suspension', grade: 'K-67 (Pipe Rollover)', producer: 'Finolex / DCW', price: '₹85.90', unit: '/kg', change: '0.0%', isUp: true, location: 'Ratnagiri' },
    { polymer: 'PET Bottle Grade', grade: 'AS01 (IV 0.80 / +₹3 hike)', producer: 'Reliance Relpet', price: '₹103.10', unit: '/kg', change: '+3.0%', isUp: true, location: 'Silvassa' },
    { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.60', unit: '/kg', change: '0.0%', isUp: true, location: 'Nhava Sheva' },
    { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Thane' },
    { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.60', unit: '/kg', change: '0.0%', isUp: true, location: 'Satnoor' },
    { polymer: 'Circular rPET', grade: 'Food-Contact Flakes', producer: 'EPR Recyclers India', price: '₹86.40', unit: '/kg', change: '+1.5%', isUp: true, location: 'Delhi NCR' },
    { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹80.90', unit: '/kg', change: '-0.9%', isUp: false, location: 'Ahmedabad' },
  ],
  onThisDay: {
    year: '1984',
    headline: 'Dec 2 Chemical Safety Watershed: Catalyst for India’s Environment (Protection) Act & Polymer EPR Rules',
    body: 'On the night of December 2–3, 1984, the methyl isocyanate (MIC) tragedy in Bhopal reshaped global chemical and polymer plant engineering forever. It drove mandatory HAZOP safety audits, polymer-lined double-containment scrubbing systems, and led directly to India enacting the Environment (Protection) Act, 1986 — the exact statutory framework governing today’s CPCB Plastic Waste Management & EPR Rules.',
  },
  executiveDigest: {
    indiaHighlight: 'Reliance cut domestic PP (-₹10 to -₹13/kg), LLDPE (-₹10/kg), and HDPE (-₹7/kg) effective Dec 1 while raising RELPET by ₹3/kg.',
    circularHighlight: 'CPCB Common EPR Portal enforces PWM Rules 2026 recycled content targets and IS 14534:2023 labelling for PET/HDPE/PP packaging.',
    engineeringHighlight: 'Brent crude climbed past $96/bbl while Indian composites & bioplastics gear up for BIOPLASTEX & ICERP 2026 in Mumbai.',
  },
}

async function main() {
  // Replace any prior Dec 2 stories + market snapshots cleanly for idempotency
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
      published_at: '2026-12-02T05:00:00.000Z',
      publish_date: PUBLISH_DATE,
      is_featured: false,
      is_published: false,
      editorial_status: 'draft',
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
