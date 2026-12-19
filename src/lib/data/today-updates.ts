// src/lib/data/today-updates.ts — Curated Daily Polymer Intelligence & Benchmark Data (Updated 18 Dec 2026)
export interface CuratedNewsItem {
  id: string
  headline: string
  summary: string
  source_name: string
  source_url: string | null
  image_url: string | null
  image_credit: string | null
  visual_type?: string | null
  rights_class?: string | null
  category: string
  region: 'India' | 'Global' | 'Regional'
  related_lesson_slug: string | null
  related_subject_slug: string | null
  published_at: string
  publish_date: string
  is_featured: boolean
}

export interface TickerBenchmarkItem {
  name: string
  price: string
  change: string
  isUp: boolean
  points: number[]
  source?: string
  date?: string
}

export interface OnThisDayInfo {
  year: string
  headline: string
  body: string
  sourceUrl?: string
  sourceName?: string
}

export interface ExecutiveDigestInfo {
  indiaHighlight: string
  circularHighlight: string
  engineeringHighlight: string
}

export function isVerifiedArticleItem(item: {
  source_name?: string | null
  source_url?: string | null
  publish_date?: string | null
}): boolean {
  const sourceName = item.source_name?.trim()
  const sourceUrl = item.source_url?.trim()
  const publishDate = item.publish_date?.trim()
  if (!sourceName || !sourceUrl || !publishDate) return false
  if (Number.isNaN(Date.parse(publishDate))) return false
  // Must have http/https scheme, host, and a non-empty path beyond domain root
  return /^https?:\/\/[^/]+\/[^/]+/.test(sourceUrl)
}

export interface PolymerPriceIndex {
  polymer: string
  grade: string
  producer: string
  price: string
  unit: string
  change: string
  isUp: boolean
  location: string
  source?: string
  date?: string
}

export const TODAY_CURATED_UPDATES: CuratedNewsItem[] = [
  {
    id: 'today-2026-12-19-01',
    headline: 'RIL Cuts Homo-PP Deemed Export Prices by ₹6/kg While Holding Domestic List Unchanged',
    summary: 'Reported December 19, 2026, Reliance Industries Limited lowered deemed export (DE) prices for polypropylene homopolymer grades across 75 pricing zones from Hazira and Jamnagar by ₹6/kg (effective December 17), while holding domestic list prices flat with price protection through December 31. In the Mumbai pricing zone, homo-PP raffia grade H034SG stands at ₹135.2/kg for DE buyers versus ₹152.7/kg domestic, with BOPP film H350FG at ₹129.3/kg (DE) and IM grade H110MA at ₹121.3/kg (DE).',
    source_name: 'BigMint',
    source_url: 'https://www.bigmint.co/insights/detail/india-ril-cuts-pp-deemed-export-prices-holds-domestic-list-819311',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative polypropylene resin compounding & processing photograph (Unsplash)',
    visual_type: 'T04',
    rights_class: 'editorial_fair_use',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'blow-moulding-extrusion-and-injection-blow-processes',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-12-19T06:06:00.000Z',
    publish_date: '2026-12-19',
    is_featured: true,
  },
  {
    id: 'today-2026-12-19-02',
    headline: 'Braskem Launches 20,000-TPA Enhanced DCPD Grade for Unsaturated Polyester Resins',
    summary: 'Reported December 19, 2026, Braskem introduced an enhanced purified dicyclopentadiene (DCPD) grade with 20,000 tonnes/year capacity at its Camaçari Industrial Complex in Bahia, Brazil. Engineered specifically for unsaturated polyester resin (UPR) formulations used in automotive components, marine hulls, wind turbine blades, and infrastructure composites, the purified grade eliminates intermediate third-party processing for formulators.',
    source_name: 'Indian Chemical News',
    source_url: 'https://www.indianchemicalnews.com/petro-chemical/braskem-launches-enhanced-dcpd-grade-to-target-global-polyester-resins-market-33075',
    image_url: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative thermoset resin chemistry & composite laboratory photograph (Unsplash)',
    visual_type: 'T07',
    rights_class: 'editorial_fair_use',
    category: 'Innovation',
    region: 'Global',
    related_lesson_slug: 'polymerization-mechanisms-addition-vs-condensation',
    related_subject_slug: 'polymer-chemistry',
    published_at: '2026-12-19T05:30:00.000Z',
    publish_date: '2026-12-19',
    is_featured: false,
  },
  {
    id: 'today-2026-12-19-04',
    headline: 'Consumer Brands Reshape Packaging Architecture Toward Higher PCR Content & Barrier Redesigns',
    summary: 'Published December 18, 2026, a Packaging Gateway industry feature highlights how major FMCG and beverage producers are cutting virgin plastic reliance by redesigning multi-layer structures, scaling post-consumer recycled (PCR) resin incorporation, and testing fibre-based barrier and refillable systems to balance shelf-life performance with tightening packaging waste regulations.',
    source_name: 'Packaging Gateway',
    source_url: 'https://www.packaging-gateway.com/features/how-major-brands-are-reshaping-their-packaging-strategies/',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative sustainable packaging & barrier film photograph (Unsplash)',
    visual_type: 'T02',
    rights_class: 'editorial_fair_use',
    category: 'Recycling',
    region: 'Global',
    related_lesson_slug: 'introduction-to-the-plastics-recycling-landscape-why-it-matters-now',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-12-18T00:15:19.000Z',
    publish_date: '2026-12-18',
    is_featured: false,
  },
  {
    id: 'today-2026-12-19-05',
    headline: 'BPCL’s ₹1.27 Lakh Crore Andhra Refinery-Petchem Complex Targets 1.5 MMTPA Dual-Feed Cracker',
    summary: 'Reported December 17, 2026, Emkay Global notes Bharat Petroleum Corporation Ltd’s ₹1.27 lakh crore Andhra Pradesh 9 MMTPA refinery and 1.5 MMTPA dual-feed ethylene cracker will lift BPCL’s petrochemical share of output from 2.4% to roughly 14% (~34% petrochemical integration). Targeting South India’s bulk polymer demand where no ethylene cracker operates, commissioning is projected across CY31–CY32.',
    source_name: 'ETEnergyWorld',
    source_url: 'https://energy.economictimes.indiatimes.com/news/oil-and-gas/bpcls-andhra-refinery-to-lift-its-petrochemical-output-share-to-14-emkay/136810699',
    image_url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative Indian refining & ethylene cracker infrastructure photograph (Unsplash)',
    visual_type: 'T03',
    rights_class: 'editorial_fair_use',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'capex-and-business-planning-for-plastics-processing',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-17T05:50:00.000Z',
    publish_date: '2026-12-17',
    is_featured: false,
  },
  {
    id: 'today-2026-12-19-06',
    headline: 'India Targets $1 Trillion Chemical Sector by 2040 Under BHAVYA Rasayan & Dahej PCPIR Push',
    summary: 'Speaking at the 8th ICC Safety & Sustainability Conclave 2026 in Vadodara (reported December 17, 2026), Department of Chemicals & Petrochemicals Secretary Tejveer Singh outlined India’s goal to scale its chemical economy from roughly $200 billion to $1 trillion by 2040. He spotlighted the Dahej PCPIR hub, the new BHAVYA Rasayan chemical-park scheme, and inclusion of petrochemicals under the RDI and Semicon 2.0 PLI schemes.',
    source_name: 'Indian Chemical News',
    source_url: 'https://www.indianchemicalnews.com/policy/india-targets-1-trillion-chemical-sector-by-2040-on-chemical-parks-green-push-33044',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative Indian petrochemical & chemical park photograph (Unsplash)',
    visual_type: 'T03',
    rights_class: 'editorial_fair_use',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'bis-compliance-raw-material-sourcing-and-government-schemes-in-india',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-17T11:30:00.000Z',
    publish_date: '2026-12-17',
    is_featured: false,
  },
  {
    id: 'today-2026-12-19-07',
    headline: 'India-EU FTA Places Chemicals & Polymers Among Priority Sectors Under Blue Valleys Initiative',
    summary: 'Reported December 17, 2026 after Brussels talks welcoming the trade pact, the India-EU Free Trade Agreement will cut tariffs on over 99% of Indian exports to the EU and 96% of EU exports to India alongside a EUR 500 million decarbonisation package. Chemicals and polymers sit in the priority Blue Valleys track to boost Indian export competitiveness and EU technology collaboration.',
    source_name: 'ETChemicals',
    source_url: 'https://chemicals.economictimes.indiatimes.com/news/industry-and-market/india-eu-fta-opens-new-doors-for-chemicals-trade/136821102',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Illustrative international trade & polymer policy photograph (Unsplash)',
    visual_type: 'T02',
    rights_class: 'editorial_fair_use',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'capex-and-business-planning-for-plastics-processing',
    related_subject_slug: 'entrepreneurship-plastics',
    published_at: '2026-12-17T12:11:00.000Z',
    publish_date: '2026-12-17',
    is_featured: false,
  },
]

// Indicative Dec 17–19, 2026 crude, cracker-feedstock & public Mumbai PP benchmarks sourced from TradingEconomics & BigMint.
export const DEFAULT_TICKER_DATA: TickerBenchmarkItem[] = [
  {
    name: 'Brent Crude Oil (CFD)',
    price: '$90.02/bbl',
    change: '+0.40%',
    isUp: true,
    points: [85.39, 89.33, 90.02],
    source: 'TradingEconomics',
    date: '18 Dec 2026',
  },
  {
    name: 'WTI Crude Oil (CFD)',
    price: '$81.25/bbl',
    change: '-0.32%',
    isUp: false,
    points: [81.24, 81.25],
    source: 'TradingEconomics',
    date: '18 Dec 2026',
  },
  {
    name: 'Naphtha (CFD)',
    price: '$731.48/T',
    change: '+1.47%',
    isUp: true,
    points: [720.91, 731.48],
    source: 'TradingEconomics',
    date: '17 Dec 2026',
  },
]

export const DEFAULT_EXECUTIVE_DIGEST: ExecutiveDigestInfo = {
  indiaHighlight: 'RIL held domestic PP list prices steady (₹152.7/kg Mumbai H034SG raffia; domestic protection continues) while cutting homo-PP deemed export rates by ₹6/kg till Dec 31 (BigMint, Dec 19), alongside BPCL’s ₹1.27L Cr Andhra cracker plan and DCPC’s BHAVYA Rasayan roadmap.',
  circularHighlight: 'Consumer goods brands accelerated mono-material redesigns, post-consumer recycled (PCR) content integration, and barrier packaging alternatives to reduce virgin plastic usage (Packaging Gateway, Dec 18).',
  engineeringHighlight: 'Brent stood at $90.02/bbl (+0.40%, Dec 18) with WTI at $81.25/bbl (-0.32%, Dec 18) and Naphtha at $731.48/T (+1.47%, Dec 17) as Braskem launched a 20,000-TPA purified DCPD grade for unsaturated polyester resin composites.',
}

// Public indicative feedstock & disclosed Mumbai zone PP reference quotes; paid member-only resin tables remain omitted.
export const INDIAN_POLYMER_PRICES: PolymerPriceIndex[] = [
  {
    polymer: 'Brent Crude Oil (Feedstock Benchmark)',
    grade: 'Indicative CFD Quote (18 Dec 2026) · tradingeconomics.com/commodity/brent-crude-oil',
    producer: 'TradingEconomics',
    price: '$90.02',
    unit: '/bbl',
    change: '+0.40%',
    isUp: true,
    location: 'Global Benchmark (Indicative)',
    source: 'TradingEconomics',
    date: '18 Dec 2026',
  },
  {
    polymer: 'WTI Crude Oil (Feedstock Benchmark)',
    grade: 'Indicative CFD Quote (18 Dec 2026) · tradingeconomics.com/commodity/crude-oil',
    producer: 'TradingEconomics',
    price: '$81.25',
    unit: '/bbl',
    change: '-0.32%',
    isUp: false,
    location: 'Global Benchmark (Indicative)',
    source: 'TradingEconomics',
    date: '18 Dec 2026',
  },
  {
    polymer: 'Naphtha (Steam Cracker Feedstock)',
    grade: 'Indicative CFD Quote (17 Dec 2026) · tradingeconomics.com/commodity/naphtha',
    producer: 'TradingEconomics',
    price: '$731.48',
    unit: '/T',
    change: '+1.47%',
    isUp: true,
    location: 'Global Cracker Feedstock (Indicative)',
    source: 'TradingEconomics',
    date: '17 Dec 2026',
  },
  {
    polymer: 'Homo-PP Raffia (H034SG · Domestic)',
    grade: 'Indicative Mumbai List Quote (19 Dec 2026) · Domestic protection continues',
    producer: 'BigMint (Mumbai Zone)',
    price: '₹152.70',
    unit: '/kg',
    change: '0.00%',
    isUp: false,
    location: 'Mumbai Zone (Indicative)',
    source: 'BigMint',
    date: '19 Dec 2026',
  },
  {
    polymer: 'Homo-PP Raffia (H034SG · Deemed Export)',
    grade: 'Indicative Mumbai DE Quote (19 Dec 2026) · DE protection till 31 Dec',
    producer: 'BigMint (Mumbai Zone)',
    price: '₹135.20',
    unit: '/kg',
    change: '-₹6.00/kg',
    isUp: false,
    location: 'Mumbai Zone DE (Indicative)',
    source: 'BigMint',
    date: '19 Dec 2026',
  },
]
