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

const PUBLISH_DATE = '2026-12-04'

const STORIES = [
  {
    headline: 'Friday Indian Polymer Spot Desk: Domestic PVC Drops Toward ₹80.90/kg After Producer Cuts as Polyolefins Extend Early-December Softness',
    summary: 'Following producer revisions—including a ₹6/kg (₹6,000/MT) downward adjustment in domestic PVC after late-November rollovers and Dec 1 polyolefin cuts of ₹7,000–₹13,000/MT—Indian spot markets softened across pipe and packaging hubs on Friday, December 4. PVC K-67 eased toward ₹80.90/kg, PP raffia drifted to ₹91.90/kg, HDPE film traded near ₹100.20/kg, and LLDPE settled at ₹93.20/kg as converters restocked cautiously.',
    source_name: 'Plastemart, Plastic4Trade & Polymerupdate India Desk',
    source_url: 'https://www.plastemart.com',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Indian Domestic Resin Distribution & Pipe Cluster Desk',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'plasticizers-flexibility-pvc',
    related_subject_slug: 'additives-compounding',
    published_at: '2026-12-04T04:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: true,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Brent Crude Retreats Toward $92.50/bbl on Rising US Inventories, Easing Asian Naphtha & Ethylene Feedstock Pressure',
    summary: 'Brent crude futures pulled back into the $92.14–$93.00/bbl band on Friday, down roughly 2.7% from mid-week highs near $95.10/bbl as record US domestic crude production and rising inventory builds outweighed Middle East maritime supply concerns. With 2027 global surplus projections weighing on crude, CFR Northeast Asia ethylene and naphtha spot values softened on subdued downstream cracker procurement.',
    source_name: 'TradingEconomics & Asian Petrochemical Feedstock Watch',
    source_url: 'https://tradingeconomics.com/commodity/brent-crude-oil',
    image_url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Upstream Naphtha & Global Crude Benchmarks',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'polymer-degradation-and-stabilization',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-04T05:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Indian PIBOs & Packaging Converters Tighten IS 14534:2023 Traceability Ahead of Escalating 60% Rigid EPR Thresholds',
    summary: 'Under India’s amended Plastic Waste Management (PWM) framework, Producers, Importers, and Brand Owners (PIBOs) are shifting away from unorganized regrind toward specification-grade secondary resins certified under IS 14534:2023 labeling and traceability norms. With phased post-consumer recycled targets climbing toward 60% for rigid packaging and 20% for flexibles, Cat-I EPR credit demand firmed toward ₹3,390/ton.',
    source_name: 'CPCB PWM Compliance Monitor & Aleph India Standards Brief',
    source_url: 'https://www.cpcb.nic.in',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'CPCB EPR Portal & IS 14534 Traceability Governance',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'lca-practice-india-epr-esg',
    related_subject_slug: 'life-cycle-assessment',
    published_at: '2026-12-04T06:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Asian Ethylene Oversupply Drives Steam Cracker Consolidation & Gas-Feedstock Pivots Over Traditional Naphtha',
    summary: 'Global ethylene oversupply continues forcing structural capacity rationalization at older naphtha steam crackers across Japan and South Korea while newer investments favor ethane and propane gas feedstocks for sharper yield economics. For Indian polymer processors and monomer importers, lower Northeast Asian spot ethylene eases cost-push risk across downstream PE, MEG, and PVC chains.',
    source_name: 'S&P Global Commodity Insights & ICIS Petrochemicals',
    source_url: 'https://www.icis.com',
    image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Steam Cracker Rationalization & Monomer Yield Economics',
    category: 'Market',
    region: 'Global',
    related_lesson_slug: 'introduction-to-polymer-structure-and-molecular-weight',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-04T06:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Chemical Pyrolysis Expands Across Multilayer Films & End-of-Life Tire Elastomers Amid Mass-Balance Accounting Scrutiny',
    summary: 'Commercial pyrolysis operators are scaling thermal depolymerization units to convert unrecyclable multilayer laminates and cross-linked rubber tire waste into naphtha-grade pyrolysis oils and recovered carbon black substitutes. Simultaneously, regulators and industry auditors across Europe and Asia are tightening mass-balance allocation rules and emissions monitoring to validate genuine virgin-plastic displacement.',
    source_name: 'European PPWR Watch & Elastomer Circularity Digest',
    source_url: 'https://www.spglobal.com',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Thermochemical Pyrolysis & Rubber Recovery Plant',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'introduction-to-mechanical-and-chemical-recycling',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-04T07:30:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'High-Purity Mass-Balance Polymers & PEEK Sterilization Traceability Reshape Medical Plastics Supply Chains',
    summary: 'Healthcare OEMs are pairing ultra-durable PEEK (polyetheretherketone) components designed for multi-cycle steam and gamma sterilization with ISCC PLUS mass-balance certified circular polymers for single-use device housings. Suppliers must verify zero leachables migration under ISO 10993 biocompatibility frameworks while cutting Scope 3 clinical plastic disposal footprints.',
    source_name: 'Medical Plastics Engineering & Healthcare Circularity Report',
    source_url: 'https://www.researchandmarkets.com',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'ISO 10993 Biocompatible PEEK & Medical Device Tooling',
    category: 'Innovation',
    region: 'Global',
    related_lesson_slug: 'biocompatibility-iso-10993-and-the-science-of-safe-polymer-body-contact',
    related_subject_slug: 'medical-plastics',
    published_at: '2026-12-04T08:15:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Polycarbonate & PC/ABS Engineering Blends Hold Firm Amid Indian EV & Electrical Enclosures Demand',
    summary: 'While commodity polyolefins absorbed steep early-December price cuts, injection-moulding grades of Polycarbonate (₹228.10/kg) and ABS (₹150.20/kg) traded largely steady on balanced Asian supply. Indian Tier-1 moulders increasingly specify flame-retardant PC/ABS blends combining polycarbonate’s impact toughness and heat deflection resistance (HDT) with ABS’s lower melt viscosity for thin-wall EV electronics housings.',
    source_name: 'Polymerupdate Engineering Resins & Automotive Plastics Desk',
    source_url: 'https://www.polymerupdate.com',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Precision Thin-Wall Injection Moulding of PC/ABS Blends',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'injection-moulding-process-parameters-and-defects',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-04T09:00:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
  {
    headline: 'Lightweight Continuous Glass & Carbon Fiber Thermoplastic Tapes Accelerate Tooling Shifts in Indian Mobility',
    summary: 'Composites fabricators supplying Indian railway interiors, EV battery enclosures, and drone airframes are pairing unidirectional glass-PP and carbon-PA6 thermoplastic prepreg tapes with rapid compression overmoulding. Unlike thermoset epoxies requiring multi-hour autoclave cures, melt-processable thermoplastic composites compress cycle times below two minutes while enabling end-of-life regrinding.',
    source_name: 'Composites World & Indian Lightweight Mobility Review',
    source_url: 'https://www.compositesworld.com',
    image_url: 'https://images.unsplash.com/photo-1517976487502-5f65342a77a9?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Unidirectional Thermoplastic Composite Tape Consolidation',
    category: 'Research',
    region: 'India',
    related_lesson_slug: 'glass-fibre-reinforced-plastics-gfrp-processing-and-applications',
    related_subject_slug: 'polymer-composites',
    published_at: '2026-12-04T09:45:00.000Z',
    publish_date: PUBLISH_DATE,
    is_featured: false,
    is_published: true,
    editorial_status: 'published',
  },
]

const MARKET_SNAPSHOT = {
  dateLabel: '4 Dec 2026',
  tickerData: [
    { name: 'Reliance Repol PP', price: '₹91.90/kg', change: '-0.5%', isUp: false, points: [102.8, 95.2, 92.8, 92.6, 92.5, 92.4, 91.9] },
    { name: 'Reliance Relene HDPE', price: '₹100.20/kg', change: '-0.6%', isUp: false, points: [108.2, 103.5, 101.2, 101.0, 100.9, 100.8, 100.2] },
    { name: 'GAIL / HPL LLDPE', price: '₹93.20/kg', change: '-0.6%', isUp: false, points: [104.2, 97.2, 94.2, 94.0, 93.9, 93.8, 93.2] },
    { name: 'Finolex / RIL PVC K-67', price: '₹80.90/kg', change: '-5.8%', isUp: false, points: [85.9, 85.9, 85.9, 85.9, 85.9, 85.9, 80.9] },
    { name: 'Reliance Relpet PET', price: '₹102.90/kg', change: '-0.4%', isUp: false, points: [100.1, 101.8, 103.1, 103.2, 103.2, 103.3, 102.9] },
    { name: 'SABIC Lexan PC', price: '₹228.10/kg', change: '-0.1%', isUp: false, points: [228.4, 228.6, 228.6, 228.5, 228.4, 228.4, 228.1] },
    { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '0.0%', isUp: true, points: [258.8, 259.0, 259.0, 259.0, 259.0, 259.0, 259.0] },
    { name: 'LG Chem ABS', price: '₹150.20/kg', change: '-0.1%', isUp: false, points: [150.4, 150.6, 150.6, 150.5, 150.4, 150.4, 150.2] },
    { name: 'Circular rPET Flakes', price: '₹86.90/kg', change: '+0.2%', isUp: true, points: [84.8, 85.1, 86.4, 86.5, 86.6, 86.7, 86.9] },
    { name: 'Circular rHDPE Granules', price: '₹80.80/kg', change: '+0.2%', isUp: true, points: [81.6, 81.2, 80.9, 80.8, 80.7, 80.6, 80.8] },
    { name: 'Brent Crude Oil', price: '$92.50/bbl', change: '-2.7%', isUp: false, points: [89.4, 91.8, 94.1, 96.0, 95.4, 95.1, 92.5] },
    { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,390/ton', change: '+0.9%', isUp: true, points: [3290, 3310, 3335, 3340, 3350, 3360, 3390] },
  ],
  polymerPrices: [
    { polymer: 'Polypropylene (PP)', grade: 'H030SG (Raffia Spot Settling)', producer: 'Reliance / HPL', price: '₹91.90', unit: '/kg', change: '-0.5%', isUp: false, location: 'Hazira / Haldia' },
    { polymer: 'HDPE', grade: 'F5400 (Film / Blow Moulding)', producer: 'Reliance Relene', price: '₹100.20', unit: '/kg', change: '-0.6%', isUp: false, location: 'Mumbai Ex-Plant' },
    { polymer: 'LLDPE', grade: 'F2001 (Rotomould / Film)', producer: 'GAIL / RIL Benchmark', price: '₹93.20', unit: '/kg', change: '-0.6%', isUp: false, location: 'Pata / Hazira' },
    { polymer: 'PVC Suspension', grade: 'K-67 (Post-₹6 Cut Correction)', producer: 'Reliance / Finolex', price: '₹80.90', unit: '/kg', change: '-5.8%', isUp: false, location: 'Ratnagiri / Dahej' },
    { polymer: 'PET Bottle Grade', grade: 'AS01 (IV 0.80 Spot)', producer: 'Reliance Relpet', price: '₹102.90', unit: '/kg', change: '-0.4%', isUp: false, location: 'Silvassa' },
    { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.10', unit: '/kg', change: '-0.1%', isUp: false, location: 'Nhava Sheva' },
    { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '0.0%', isUp: true, location: 'Thane' },
    { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.20', unit: '/kg', change: '-0.1%', isUp: false, location: 'Satnoor' },
    { polymer: 'Circular rPET', grade: 'Food-Contact Flakes (SSP)', producer: 'EPR Recyclers India', price: '₹86.90', unit: '/kg', change: '+0.2%', isUp: true, location: 'Delhi NCR' },
    { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹80.80', unit: '/kg', change: '+0.2%', isUp: true, location: 'Ahmedabad' },
  ],
  onThisDay: {
    year: '2007',
    headline: 'NASA Patents Functionalized Carbon Nanotube Polymer Composites (US Patent 7,304,103)',
    body: 'Granted December 4, 2007, NASA researchers patented covalent and non-covalent diazonium-based chemical functionalization to integrate single-walled carbon nanotubes cleanly inside host polymer matrices. By overcoming nanotube agglomeration and strengthening interfacial shear transfer, the breakthrough paved the way for lightweight structural aerospace composites and electrically conductive ESD nanocomposites.',
  },
  executiveDigest: {
    indiaHighlight: 'Domestic PVC tumbled toward ₹80.90/kg (-5.8%) after producer ₹6/kg cuts while Reliance/HPL polyolefins stayed soft (PP ₹91.90/kg, HDPE ₹100.20/kg).',
    circularHighlight: 'IS 14534:2023 traceability and escalating 60% rigid PWM mandates firmed Cat-I EPR credits to ₹3,390/ton alongside pyrolysis scaling.',
    engineeringHighlight: 'Brent crude slid to $92.50/bbl (-2.7%) on US inventory builds as Asian naphtha crackers pivoted toward ethane and rapid thermoplastic composites.',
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
      published_at: '2026-12-04T04:00:00.000Z',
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
