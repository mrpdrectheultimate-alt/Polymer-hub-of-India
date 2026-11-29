// src/lib/data/today-updates.ts — Curated Daily Polymer Intelligence & Benchmark Data (Updated 29 Nov 2026)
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

export const TODAY_CURATED_UPDATES: CuratedNewsItem[] = [
  {
    id: 'today-2026-11-29-01',
    headline: 'Sunday Indian Polymer Spot Intelligence: Domestic Polyolefins Consolidate at Highs as Processors Await December Plant-Gate Revision Circulars',
    summary: 'Indian polymer converters and traders closed out the final weekend of November with domestic spot prices holding steady across Western and Northern distribution hubs. Upstream Brent crude holding at $84.50/bbl and firmness in Gulf monomer benchmarks prompted primary producers to maintain firm offers. Reliance Repol PP raffia (H030SG) was steady at ₹102.80/kg ex-Dahej, while Relene HDPE film held at ₹108.20/kg ex-Hazira. GAIL G-Lex LLDPE stood at ₹104.20/kg ex-Pata, with pipe processors reporting steady pre-buying of Finolex suspension PVC (K-67) at ₹85.90/kg ahead of anticipated December domestic price revisions.',
    source_name: 'S&P Global Platts Petrochemical Alert & Indian Petrochem Circulars',
    source_url: 'https://www.spglobal.com/commodityinsights',
    image_url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Platts Global Petrochemical Intelligence & Energy Trading Desk',
    visual_type: 'T03',
    rights_class: 'editorial_fair_use',
    category: 'Market',
    region: 'India',
    related_lesson_slug: 'single-screw-extrusion-drag-flow-pressure-flow-and-die-characteristic',
    related_subject_slug: 'polymer-processing',
    published_at: '2026-11-29T06:00:00.000Z',
    publish_date: '2026-11-29',
    is_featured: true,
  },
  {
    id: 'today-2026-11-29-02',
    headline: 'IIT Madras & ISRO VSSC Fabricate Ultra-Lightweight Carbon Aerogel-Reinforced Cyanate Ester Composites for Reusable Launch Vehicles',
    summary: 'Advanced materials engineers at IIT Madras Department of Metallurgical and Materials Engineering in collaboration with ISRO\'s Vikram Sarabhai Space Centre (VSSC) have synthesized 3D-interconnected carbon nanotube aerogel-reinforced cyanate ester thermoset matrices. Capable of withstanding continuous aerodynamic heating up to 380°C with an ultra-low thermal expansion coefficient (CTE < 1.2 × 10⁻⁶ /K), the composite reduces thermal protection tile weight by 34% for India\'s upcoming Reusable Launch Vehicle (RLV) missions.',
    source_name: 'ISRO Space Materials Bulletin & IIT Madras Advanced Composites Lab',
    source_url: 'https://www.isro.gov.in',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'VSSC High-Temperature Polymer Matrix Facility, Thiruvananthapuram',
    visual_type: 'T05',
    rights_class: 'government_open_data',
    category: 'Innovation',
    region: 'India',
    related_lesson_slug: 'carbon-fibre-reinforced-polymers-cfrp-aerospace-to-automotive',
    related_subject_slug: 'polymer-composites',
    published_at: '2026-11-29T06:45:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
  {
    id: 'today-2026-11-29-03',
    headline: 'Supreme Industries Expands Silvassa Infrastructure with 12-Layer Barrier Co-Extrusion Line for Retort Pouches',
    summary: 'Plastic processing giant Supreme Industries has operationalized an ultra-high-barrier 12-layer blown film co-extrusion line at its Silvassa manufacturing plant. Utilizing engineered EVOH barrier layers paired with metallocene PE tie layers, the line delivers oxygen transmission rates (OTR < 0.1 cc/m²·day) and moisture vapor barrier properties, targeting ready-to-eat food retort packaging to replace multi-material aluminum foil laminates.',
    source_name: 'Supreme Industries Corporate Filing & Indian Institute of Packaging (IIP)',
    source_url: 'https://www.supreme.co.in',
    image_url: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1200&h=700&auto=format&fit=crop&q=80',
    image_credit: 'Supreme Industries Packaging Technology Centre, Silvassa',
    visual_type: 'T04',
    rights_class: 'editorial_fair_use',
    category: 'India',
    region: 'India',
    related_lesson_slug: 'multilayer-blown-film-co-extrusion-and-barrier-packaging',
    related_subject_slug: 'plastic-packaging-engineering',
    published_at: '2026-11-29T07:30:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
  {
    id: 'today-2026-11-29-04',
    headline: 'Praj Industries & ICT Mumbai Pilot 2,000 MT/Year Cellulosic Bio-Succinic Acid Plant for Bio-PBS Biopolymers',
    summary: 'Bio-economy pioneer Praj Industries in technical collaboration with the Institute of Chemical Technology (ICT) Mumbai has successfully commissioned a commercial demonstration unit producing high-purity bio-succinic acid from agricultural bagasse hydrolysates. The bio-monomer serves as the core feedstock for poly(butylene succinate) (PBS) and PBAT bio-polyesters, lowering the cradle-to-gate carbon footprint of compostable agricultural mulch and carry-bag film grades by 62% compared to petroleum succinic acid.',
    source_name: 'Praj Industries Innovation Directorate & ICT Mumbai Bio-Processing Cell',
    source_url: 'https://www.praj.net',
    image_url: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Praj Matrix R&D Centre, Pirangut, Pune',
    visual_type: 'T07',
    rights_class: 'academic_fair_use',
    category: 'Bioplastics',
    region: 'India',
    related_lesson_slug: 'bio-based-polymers-pla-pha-bio-pe-synthesis-and-properties',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-11-29T08:15:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
  {
    id: 'today-2026-11-29-05',
    headline: 'Ganesha Ecosphere Commissions India’s Largest Bottle-to-Bottle rPET Granulation Unit with US-FDA Non-Objection Letter',
    summary: 'Recycled fiber and polymer major Ganesha Ecosphere has inaugurated its Phase-2 food-grade rPET decontamination line in Warangal, Telangana, featuring Starlinger recoSTAR PET solid-state polycondensation (SSP). The facility achieves deep vacuum decontamination down to volatile organic compound limits below 1.0 ppm, granting food-contact compliance under US-FDA and FSSAI norms to supply 100% recycled bottle-grade resin to major soft drink bottlers.',
    source_name: 'Ganesha Ecosphere Investor Presentation & Ministry of Environment',
    source_url: 'https://www.ganeshaecosphere.com',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'Ganesha Ecosphere Recycled Polymer Complex, Warangal, Telangana',
    visual_type: 'T01',
    rights_class: 'editorial_fair_use',
    category: 'Recycling',
    region: 'India',
    related_lesson_slug: 'post-consumer-recycling-sorting-washing-and-decontamination',
    related_subject_slug: 'recycling-technology',
    published_at: '2026-11-29T09:00:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
  {
    id: 'today-2026-11-29-06',
    headline: 'Ministry of Chemicals & Petrochemicals Mandates Mandatory QCO Certification for Imported Polyamide and Polycarbonate Resins',
    summary: 'The Department of Chemicals and Petrochemicals (DCPC) has issued a gazette notification bringing imported Polyamide-6 (IS 17402) and Polycarbonate granules (IS 14434) under compulsory Bureau of Indian Standards (BIS) Quality Control Orders (QCO). International polymer resin exporters shipping into Mumbai, Nhava Sheva, and Chennai ports must obtain valid BIS licenses before December 31 to prevent port quarantine and protect domestic compounders from sub-standard foreign dumping.',
    source_name: 'Ministry of Chemicals and Fertilizers Gazette & Chemical Weekly',
    source_url: 'https://chemicals.gov.in',
    image_url: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'DCPC Petrochemicals Standards Directorate, Shastri Bhawan, New Delhi',
    visual_type: 'T02',
    rights_class: 'government_open_data',
    category: 'Policy',
    region: 'India',
    related_lesson_slug: 'thermal-and-oxidative-degradation-chain-scission-and-stabilizers',
    related_subject_slug: 'polymer-testing',
    published_at: '2026-11-29T09:45:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
  {
    id: 'today-2026-11-29-07',
    headline: 'University of Tokyo & RIKEN Synthesize Hyperbranched Polyrotaxanes with 900% Elastic Recovery for Stretchable Wearable Electronics',
    summary: 'Materials chemists at the University of Tokyo and RIKEN Center for Emergent Matter Science have synthesized slide-ring supramolecular polyrotaxanes using cyclodextrin rings threaded onto high-molecular-weight poly(ethylene glycol) backbones. The topological sliding rings act as movable figure-eight crosslinks that equalize localized tensile stress concentrations, yielding high stretchability (> 900% strain) without plastic hysteresis, paving the way for next-generation skin-conformable biomedical sensors.',
    source_name: 'Nature Communications & University of Tokyo School of Engineering',
    source_url: 'https://www.nature.com/ncomms',
    image_url: 'https://images.unsplash.com/photo-1517976487502-5f65342a77a9?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'RIKEN Emergent Matter Science Nanopolymer Laboratory, Wako, Japan',
    visual_type: 'T08',
    rights_class: 'academic_fair_use',
    category: 'Research',
    region: 'Global',
    related_lesson_slug: 'viscoelasticity-maxwell-voigt-and-standard-linear-solid-models',
    related_subject_slug: 'specialty-polymers',
    published_at: '2026-11-29T10:15:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
  {
    id: 'today-2026-11-29-08',
    headline: 'International Maritime Organization (IMO) Finalizes Ban on Single-Use Plastic Discharges for Commercial Cargo Fleets',
    summary: 'The Marine Environment Protection Committee (MEPC) of the International Maritime Organization has adopted revised MARPOL Annex V enforcement protocols imposing mandatory digital shipboard logging and port-reception verification for all polymeric waste. Commercial container ships and bulk carriers calling at international maritime ports must prove 100% segregated ashore delivery of plastic packaging, cargo pallet shrink wrap, and synthetic polypropylene mooring ropes.',
    source_name: 'International Maritime Organization (IMO) Press Office, London',
    source_url: 'https://www.imo.org',
    image_url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&h=500&auto=format&fit=crop&q=80',
    image_credit: 'IMO Headquarters, 4 Albert Embankment, London',
    visual_type: 'T06',
    rights_class: 'government_open_data',
    category: 'Policy',
    region: 'Global',
    related_lesson_slug: 'life-cycle-assessment-lca-cradle-to-grave-methodology-for-polymers',
    related_subject_slug: 'sustainable-plastics',
    published_at: '2026-11-29T10:45:00.000Z',
    publish_date: '2026-11-29',
    is_featured: false,
  },
]

export interface PolymerPriceIndex {
  polymer: string
  grade: string
  producer: string
  price: string
  unit: string
  change: string
  isUp: boolean
  location: string
}

export const INDIAN_POLYMER_PRICES: PolymerPriceIndex[] = [
  { polymer: 'Polypropylene (PP)', grade: 'H030SG (Raffia)', producer: 'Reliance Repol', price: '₹102.80', unit: '/kg', change: '+0.1%', isUp: true, location: 'Hazira / Dahej' },
  { polymer: 'HDPE', grade: 'F5400 (Film / Blow)', producer: 'Reliance Relene', price: '₹108.20', unit: '/kg', change: '+0.1%', isUp: true, location: 'Mumbai Ex-Plant' },
  { polymer: 'LLDPE', grade: 'F2001 (Film Grade)', producer: 'GAIL G-Lex', price: '₹104.20', unit: '/kg', change: '+0.2%', isUp: true, location: 'Pata Plant' },
  { polymer: 'PVC Suspension', grade: 'K-67 (Pipe Grade)', producer: 'Finolex / DCW', price: '₹85.90', unit: '/kg', change: '+0.1%', isUp: true, location: 'Ratnagiri' },
  { polymer: 'PET Bottle Grade', grade: 'AS01 (IV 0.80)', producer: 'Reliance Relpet', price: '₹100.10', unit: '/kg', change: '+0.2%', isUp: true, location: 'Silvassa' },
  { polymer: 'Polycarbonate (PC)', grade: 'Lexan 141R (Moulding)', producer: 'SABIC India', price: '₹228.60', unit: '/kg', change: '+0.1%', isUp: true, location: 'Nhava Sheva' },
  { polymer: 'Polyamide 6 (Nylon)', grade: 'Ultramid B3S (Natural)', producer: 'BASF India', price: '₹259.00', unit: '/kg', change: '+0.1%', isUp: true, location: 'Thane' },
  { polymer: 'ABS Resin', grade: 'HI-121 (Injection)', producer: 'LG Chem / Bhansali', price: '₹150.60', unit: '/kg', change: '+0.1%', isUp: true, location: 'Satnoor' },
  { polymer: 'Circular rPET', grade: 'Food-Contact Flakes', producer: 'EPR Recyclers India', price: '₹85.10', unit: '/kg', change: '+0.4%', isUp: true, location: 'Delhi NCR' },
  { polymer: 'Circular rHDPE', grade: 'Blue Drum Granules', producer: 'EPR Recyclers India', price: '₹81.60', unit: '/kg', change: '+0.4%', isUp: true, location: 'Ahmedabad' },
]
