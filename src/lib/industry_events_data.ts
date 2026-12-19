export interface IndustryEvent {
  id: string
  title: string
  shortTitle: string
  slug: string
  startDate: string // YYYY-MM-DD
  endDate: string // YYYY-MM-DD
  dateDisplay: string
  monthYearBadge: string
  city: string
  state: string
  venue: string
  focus: string
  focusTags: string[]
  organizer: string
  sourceName: string
  sourceUrl: string
  lastVerified: string
  eventType: 'Exhibition & Expo' | 'Academic Conference' | 'Industry Summit'
  priorityBadge?: 'P0 Flagship' | 'P1 Regional' | 'P1 Research'
  isAnchorEvent?: boolean
  idealFor: string[]
  whatToSee: { step: string; title: string; desc: string }[]
  studentMode: {
    advice: string
    keyPavilions: string[]
    networkingTip: string
  }
}

// ── 1. ACTIVE UPCOMING 2027 INDUSTRY EVENTS (DATES CONFIRMED VIA OFFICIAL PORTALS) ──
export const VERIFIED_INDUSTRY_EVENTS: IndustryEvent[] = [
  {
    id: 'event-008',
    title: 'POLYMERA 2027 — International Conference on Advances in Polymeric Materials and Products',
    shortTitle: 'POLYMERA 2027 Conference',
    slug: 'polymera-2027-kottayam',
    startDate: '2027-01-20',
    endDate: '2027-01-23',
    dateDisplay: 'January 20 – 23, 2027',
    monthYearBadge: 'JAN 2027',
    city: 'Kottayam',
    state: 'Kerala',
    venue: 'Convergence Academia Complex, School of Polymer Science and Technology (SPST), Mahatma Gandhi University, Kottayam, Kerala 686560',
    focus: 'Academic & research conference themed "Rubber Innovations — Bridging Academia, Industry and Society", covering nanocomposites, elastomers, biopolymers, and green polymer chemistry.',
    focusTags: ['Academic Conference', 'Rubber & Elastomers', 'Biopolymers', 'Smart Materials', 'R&D Papers'],
    organizer: 'School of Polymer Science and Technology (SPST), Mahatma Gandhi University',
    sourceName: 'POLYMERA 2027 Official Portal (SPST MGU)',
    sourceUrl: 'http://iiucnn.in/user/journals/details/Polymera2027',
    lastVerified: '19 Dec 2026',
    eventType: 'Academic Conference',
    priorityBadge: 'P1 Research',
    isAnchorEvent: false,
    idealFor: [
      'B.Tech / M.Tech / PhD Polymer Science Researchers',
      'GATE XE5 Aspirants & Academic Faculty',
      'Natural Rubber & Elastomer Technologists',
      'Biopolymer & Sustainable Material Developers'
    ],
    whatToSee: [
      { step: '01', title: 'Technical Research Sessions', desc: 'Oral and poster sessions covering rubber innovations, polymer nanocomposites, hydrogels, and polymer synthesis.' },
      { step: '02', title: 'Pre-Conference Workshop', desc: 'Hands-on academic sessions introducing elastomer characterization, rheology, and polymer physics methods.' },
      { step: '03', title: 'Young Scientist & Student Presentations', desc: 'Research presentations covering TEM, AFM, DSC, DMA, and structure-property correlations.' }
    ],
    studentMode: {
      advice: 'Hosted by SPST at Mahatma Gandhi University in Kerala with conference dates Jan 20–23, 2027. Relevant forum for research students interested in rubber and polymer materials.',
      keyPavilions: ['Oral Presentation Theatre', 'Poster Session Gallery', 'Pre-Conference Workshop Hall'],
      networkingTip: 'Discuss characterization methodologies with faculty and doctoral presenters; prepare a concise summary of your academic project.'
    }
  },
  {
    id: 'event-007',
    title: 'Plastivision India 2027 — 13th International Plastics Exhibition & Conference',
    shortTitle: 'Plastivision India 2027',
    slug: 'plastivision-india-mumbai-2027',
    startDate: '2027-01-21',
    endDate: '2027-01-25',
    dateDisplay: 'January 21 – 25, 2027',
    monthYearBadge: 'JAN 2027',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'Bombay Exhibition Centre (BEC), NESCO, Goregaon East, Mumbai, Maharashtra 400063',
    focus: 'Major Indian international plastics showcase spanning polymer raw materials, injection & extrusion machinery, precision moulds, automation, and plastics recycling.',
    focusTags: ['Flagship Exhibition', 'AIPMA', 'Machinery & Moulds', 'Polymer Resins', 'Recycling Tech'],
    organizer: 'The All India Plastics Manufacturers’ Association (AIPMA)',
    sourceName: 'AIPMA / Plastivision India 2027 Official Portal',
    sourceUrl: 'https://www.plastivision.org',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P0 Flagship',
    isAnchorEvent: true,
    idealFor: [
      'Polymer Engineering & Chemical Engineering Students',
      'Plant Production & Toolroom Specialists',
      'Raw Material, Masterbatch & Additive Formulators',
      'Automation & Processing Equipment Engineers'
    ],
    whatToSee: [
      { step: '01', title: 'Processing Machinery Halls', desc: 'Injection moulding presses, blow moulding setups, extrusion lines, and auxiliary automation systems running live demonstrations.' },
      { step: '02', title: 'Raw Materials & Masterbatch Zone', desc: 'Exhibits of commodity polyolefins, engineering thermoplastics, color masterbatches, and UV/antioxidant stabilizers.' },
      { step: '03', title: 'Circular Plastics & Recycling', desc: 'Mechanical wash-line technology, rPET decontamination systems, and biopolymer compounding.' },
      { step: '04', title: 'Moulds, Dies & Tooling Pavilion', desc: 'Hot runner manifolds, CNC mould-making tooling, EDM components, and conformal cooling inserts.' }
    ],
    studentMode: {
      advice: 'Held across five days (Jan 21–25, 2027) at NESCO Mumbai; check the official AIPMA portal ahead of time for student registration policies and pavilion maps.',
      keyPavilions: ['Raw Materials & Polymers Hall', 'Machinery in Motion Halls', 'Moulds, Dies & Automation', 'Recycling & Sustainability Zone'],
      networkingTip: 'Prepare specific technical questions on cycle-time reduction, MFI grade selection, and tooling design before visiting exhibitor booths.'
    }
  },
  {
    id: 'event-014',
    title: 'PLASTASIA 2027 — 9th International Plastics Exhibition',
    shortTitle: 'PLASTASIA 2027 New Delhi',
    slug: 'plastasia-new-delhi-2027',
    startDate: '2027-05-20',
    endDate: '2027-05-23',
    dateDisplay: 'May 20 – 23, 2027',
    monthYearBadge: 'MAY 2027',
    city: 'New Delhi',
    state: 'Delhi NCR',
    venue: 'Bharat Mandapam (Pragati Maidan), New Delhi 110001',
    focus: '9th edition plastics manufacturing exhibition covering injection and extrusion machinery, raw materials, masterbatches, moulds & dies, and recycling systems.',
    focusTags: ['9th Edition', 'Bharat Mandapam', 'Processing Machinery', 'Moulds & Dies', 'Raw Materials'],
    organizer: 'Triune Exhibitors Pvt. Ltd. (TEPL)',
    sourceName: 'PLASTASIA 2027 Official Portal',
    sourceUrl: 'https://www.plastasia.in',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: [
      'Plastics Processing & Extrusion Engineers',
      'Mould Makers & Toolroom Technicians',
      'Masterbatch & Compounding Specialists',
      'Polymer & Mechanical Engineering Students'
    ],
    whatToSee: [
      { step: '01', title: 'Extrusion & Moulding Equipment', desc: 'Injection moulding presses, pipe and film extrusion hardware, and process control systems.' },
      { step: '02', title: 'Polymer Grades & Additives', desc: 'Commodity and engineering thermoplastics, calcium carbonate fillers, and processing aids.' },
      { step: '03', title: 'Recycling & Post-Processing', desc: 'Plastic granulation, shredding, washing lines, and scrap reprocessing units.' }
    ],
    studentMode: {
      advice: 'Dates and venue listed per the official PLASTASIA 2027 site (May 20–23, 2027 at Bharat Mandapam, New Delhi). Useful exhibition to compare extrusion and moulding hardware.',
      keyPavilions: ['Machinery & Processing Hall', 'Raw Materials & Masterbatch Zone', 'Tooling & Auxiliaries'],
      networkingTip: 'Review extrusion screw zones, L/D ratios, and clamp tonnage calculations before talking with machinery application engineers.'
    }
  },
  {
    id: 'event-packplus-2027',
    title: 'PackPlus 2027 — Packaging, Converting & Supply Chain Exhibition',
    shortTitle: 'PackPlus 2027 New Delhi',
    slug: 'packplus-delhi-2027',
    startDate: '2027-07-22',
    endDate: '2027-07-24',
    dateDisplay: 'July 22 – 24, 2027',
    monthYearBadge: 'JUL 2027',
    city: 'New Delhi',
    state: 'Delhi NCR',
    venue: 'Bharat Mandapam (Pragati Maidan), New Delhi 110001',
    focus: 'Packaging, converting, and supply-chain showcase covering flexible barrier films, co-extrusion pouches, rigid plastic containers, and sustainable packaging compliance.',
    focusTags: ['Flexible Packaging', 'Barrier Films', 'RX India', 'Bharat Mandapam', 'Converting Tech'],
    organizer: 'RX India (Reed Exhibitions)',
    sourceName: 'PackPlus 2027 Official Portal',
    sourceUrl: 'https://www.packplus.in',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P0 Flagship',
    isAnchorEvent: true,
    idealFor: [
      'Flexible Packaging Converters & Multi-layer Film Engineers',
      'FMCG, Food & Pharma Packaging Developers',
      'Barrier Resin Specialists (EVOH, PA, PET)',
      'Polymer Packaging & Recycling Students'
    ],
    whatToSee: [
      { step: '01', title: 'Multilayer Barrier Extrusion', desc: 'Co-extruded barrier film structures for food, beverage, and pharmaceutical shelf-life performance.' },
      { step: '02', title: 'Converting, Pouching & FFS', desc: 'Form-fill-seal systems, stand-up pouch lines, and solventless lamination technologies.' },
      { step: '03', title: 'Recyclable Mono-Material Substrates', desc: 'All-PE and all-PP recyclable flexible laminate structures engineered for packaging EPR compliance.' }
    ],
    studentMode: {
      advice: 'Scheduled for July 22–24, 2027 alongside the International Packaging Conclave at Bharat Mandapam, New Delhi. Focus on OTR/WVTR barrier physics and mono-material recyclability.',
      keyPavilions: ['Flexible Packaging Hall', 'Converting & Printing Arena', 'International Packaging Conclave'],
      networkingTip: 'Ask converting exhibitors about ASTM barrier test standards and seal-initiation temperatures in multilayer films.'
    }
  },
  {
    id: 'event-indplas-2027',
    title: 'INDPLAS 2027 — Eastern India International Plastics Exhibition',
    shortTitle: 'INDPLAS 2027 Kolkata',
    slug: 'indplas-kolkata-2027',
    startDate: '2027-11-19',
    endDate: '2027-11-22',
    dateDisplay: 'November 19 – 22, 2027',
    monthYearBadge: 'NOV 2027',
    city: 'Kolkata',
    state: 'West Bengal',
    venue: 'Biswa Bangla Mela Prangan (Milan Mela), Opp. Science City, J.B.S. Haldane Avenue, Kolkata, West Bengal 700046',
    focus: 'Eastern India flagship plastics showcase covering injection moulding, blow moulding, multilayer film extrusion, recycling machinery, and polymer masterbatches.',
    focusTags: ['Eastern India Hub', 'IPF Kolkata', 'Milan Mela', 'Injection & Extrusion', 'Recycling'],
    organizer: 'Indian Plastics Federation (IPF)',
    sourceName: 'INDPLAS 2027 Official Portal (IPF)',
    sourceUrl: 'https://www.indplas.in',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P0 Flagship',
    isAnchorEvent: true,
    idealFor: [
      'Eastern India Polymer Processors & Machinery Engineers',
      'Blow Moulding & Industrial Container Manufacturers',
      'Masterbatch & Compounding Technicians',
      'Polymer Science & Engineering Students'
    ],
    whatToSee: [
      { step: '01', title: 'Extrusion & Blow Moulding Systems', desc: 'Industrial container extrusion blow moulding lines and multilayer packaging film equipment.' },
      { step: '02', title: 'Resin, Additive & Masterbatch Stalls', desc: 'Polyolefin suppliers, color masterbatches, and stabilizer additive formulations.' },
      { step: '03', title: 'Plastics Recycling Hardware', desc: 'Washing systems, optical sorting, and mechanical recycling compounders.' }
    ],
    studentMode: {
      advice: 'Listed on the official INDPLAS portal for November 19–22, 2027 at Milan Mela, Kolkata. Key regional show organized by Indian Plastics Federation.',
      keyPavilions: ['Machinery Arena', 'Polymers & Masterbatch Hall', 'Recycling & Sustainability Zone'],
      networkingTip: 'Ask processing machinery engineers about parison programming in blow moulding and cooling optimization.'
    }
  }
];

// ── 2. HISTORICAL ARCHIVE: CONCLUDED 2026 EVENTS ─────────────────────────────
export const ARCHIVED_INDUSTRY_EVENTS: IndustryEvent[] = [
  {
    id: 'event-005',
    title: 'RACE 2026 — Recycling & Compounding Expo Mumbai',
    shortTitle: 'RACE Expo 2026 Mumbai',
    slug: 'race-recycling-mumbai-2026',
    startDate: '2026-12-14',
    endDate: '2026-12-16',
    dateDisplay: 'December 14 – 16, 2026',
    monthYearBadge: 'DEC 2026',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'Hall 3, Bombay Exhibition Centre (BEC/NESCO), Goregaon East, Mumbai 400063',
    focus: 'Post-consumer polymer recycling, twin-screw compounding extruders, melt decontamination, optical sorting, and EPR compliance.',
    focusTags: ['Completed Event', 'Mechanical Recycling', 'Twin-Screw Compounding', 'Optical Sorting'],
    organizer: 'Polymerupdate & AMI Plastics Events',
    sourceName: 'Polymerupdate Official Archive',
    sourceUrl: 'https://www.polymerupdate.com',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Recycling Plant Managers', 'Compounding Engineers', 'EPR Compliance Specialists'],
    whatToSee: [
      { step: '01', title: 'Optical Flake Sorters', desc: 'NIR spectroscopic sorting systems separating PET, HDPE, and PP.' },
      { step: '02', title: 'Twin-Screw Degassing Extruders', desc: 'High-vacuum devolatilization compounding units for recycled pellets.' }
    ],
    studentMode: {
      advice: 'Concluded December 16, 2026 at BEC Goregaon, Mumbai.',
      keyPavilions: ['Recycling Machinery Hall', 'Compounding & Masterbatch Zone'],
      networkingTip: 'Review twin-screw vacuum degassing fundamentals in our Compounding lesson.'
    }
  },
  {
    id: 'event-006',
    title: 'ICERP 2026 — International Conference & Exhibition on Reinforced Plastics',
    shortTitle: 'ICERP 2026 Mumbai',
    slug: 'icerp-mumbai-2026',
    startDate: '2026-12-14',
    endDate: '2026-12-16',
    dateDisplay: 'December 14 – 16, 2026',
    monthYearBadge: 'DEC 2026',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'Bombay Exhibition Centre (BEC/NESCO), Goregaon East, Mumbai 400063',
    focus: 'FRP/GRP composites, glass and carbon fiber reinforcement, resin transfer moulding (RTM), pultrusion, and thermoset resin systems.',
    focusTags: ['Completed Event', 'FRP Composites', 'Glass Fiber', 'RTM & Pultrusion'],
    organizer: 'FRP Institute India',
    sourceName: 'FRP Institute Official Portal',
    sourceUrl: 'https://www.icerp.in',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Composite Materials Engineers', 'Thermoset Resin Formulators', 'FRP Researchers'],
    whatToSee: [
      { step: '01', title: 'Pultrusion & Filament Winding', desc: 'Continuous pultrusion dies producing structural FRP components.' },
      { step: '02', title: 'Resin Transfer Moulding', desc: 'Vacuum-assisted resin infusion setups for structural composite parts.' }
    ],
    studentMode: {
      advice: 'Concluded December 16, 2026 in Mumbai.',
      keyPavilions: ['Composites Materials Hall', 'FRP Machinery Arena'],
      networkingTip: 'Study rule-of-mixtures and SMC/BMC composite cure kinetics in the library.'
    }
  },
  {
    id: 'event-004',
    title: 'BIOPLASTEX 2026 — 8th International Exhibition on Bio-Plastics & Sustainable Packaging',
    shortTitle: 'BIOPLASTEX 2026 Mumbai',
    slug: 'bioplastex-mumbai-2026',
    startDate: '2026-12-11',
    endDate: '2026-12-12',
    dateDisplay: 'December 11 – 12, 2026',
    monthYearBadge: 'DEC 2026',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'Nehru Centre, Dr. Annie Besant Road, Worli, Mumbai 400018',
    focus: 'Biodegradable polymers, PLA, PHA, bio-PBS, compostable films, industrial composting standards, and bio-based packaging solutions.',
    focusTags: ['Completed Event', 'Bio-Plastics', 'PLA & PHA', 'Compostable Materials'],
    organizer: 'BIOPLASTEX Secretariat & Bioplastics Council India',
    sourceName: 'BIOPLASTEX Official Portal',
    sourceUrl: 'https://www.bioplastex.com',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Biopolymer Researchers', 'Compostable Packaging Converters'],
    whatToSee: [
      { step: '01', title: 'PLA & PHA Compounders', desc: 'Bio-based and compostable resin pellets and blown film grades.' },
      { step: '02', title: 'ISO 17088 Testing Hubs', desc: 'Disintegration and compostability testing protocols.' }
    ],
    studentMode: {
      advice: 'Concluded December 12, 2026 at Nehru Centre, Mumbai.',
      keyPavilions: ['Biopolymer Materials Hall', 'Testing & Standards Pavilion'],
      networkingTip: 'Review bio-polymer thermal degradation windows in Polymer Degradation.'
    }
  },
  {
    id: 'event-003',
    title: 'Plast Asia Central Expo 2026 — Raipur Plastics & Infrastructure Expo',
    shortTitle: 'Plast Central Raipur',
    slug: 'plast-central-raipur-2026',
    startDate: '2026-12-04',
    endDate: '2026-12-07',
    dateDisplay: 'December 4 – 7, 2026',
    monthYearBadge: 'DEC 2026',
    city: 'Raipur',
    state: 'Chhattisgarh',
    venue: 'Shriram Business Park / Science Centre Ground, Vidhan Sabha Road, Raipur 492007',
    focus: 'Central India regional infrastructure expo. HDPE/PVC pipe extrusion, agricultural drip irrigation systems, and woven sack looms.',
    focusTags: ['Completed Event', 'Agricultural Plastics', 'HDPE/PVC Pipes', 'Woven Sacks'],
    organizer: 'Chhattisgarh Plastics Manufacturers Association (CPMA)',
    sourceName: 'CPMA Archive',
    sourceUrl: 'https://www.tradeindia.com',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Pipe & Drip Irrigation Extruders', 'Woven Sack Plant Supervisors'],
    whatToSee: [
      { step: '01', title: 'HDPE Pipe Extrusion', desc: 'Continuous pipe extrusion dies and vacuum sizing calibration tanks.' }
    ],
    studentMode: {
      advice: 'Concluded December 7, 2026 in Raipur.',
      keyPavilions: ['Pipe Extrusion Pavilion'],
      networkingTip: 'Review extrusion die geometry and calibration physics.'
    }
  },
  {
    id: 'event-002',
    title: 'Plast Pack 2026 — International Plastics & Packaging Exhibition',
    shortTitle: 'Plast Pack Indore',
    slug: 'plast-pack-indore-2026',
    startDate: '2026-11-27',
    endDate: '2026-11-30',
    dateDisplay: 'November 27 – 30, 2026',
    monthYearBadge: 'NOV 2026',
    city: 'Indore',
    state: 'Madhya Pradesh',
    venue: 'Labh Ganga Exhibition Centre, Bypass Road, Indore 452010',
    focus: 'Plastics processing, flexible barrier packaging, multilayer blown film lines, and industrial printing.',
    focusTags: ['Completed Event', 'Packaging Films', 'Blow Moulding', 'Converting'],
    organizer: 'Indian Plast Pack Forum (IPPF) & IPMA',
    sourceName: 'IPMA Archive',
    sourceUrl: 'https://www.tradeindia.com',
    lastVerified: '18 Dec 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Flexible Packaging Engineers', 'Film Converters'],
    whatToSee: [
      { step: '01', title: 'Multilayer Blown Film Lines', desc: 'Co-extrusion dies for barrier packaging films.' }
    ],
    studentMode: {
      advice: 'Concluded November 30, 2026 in Indore.',
      keyPavilions: ['Packaging & Converting Hall'],
      networkingTip: 'Explore Packaging & Barrier Films lessons.'
    }
  },
  {
    id: 'arch-008',
    title: 'Plast Champions — International Plastics Expo 2026',
    shortTitle: 'Plast Champions Vadodara',
    slug: 'plast-champions-vadodara-2026',
    startDate: '2026-10-30',
    endDate: '2026-11-01',
    dateDisplay: 'October 30 – November 1, 2026',
    monthYearBadge: 'OCT 2026',
    city: 'Vadodara',
    state: 'Gujarat',
    venue: 'Vadodara Exhibition Grounds, Vadodara, Gujarat 390019',
    focus: 'Plastics raw materials, high-speed processing machinery, masterbatches, and auxiliary equipment.',
    focusTags: ['Completed Event', 'Plastics Materials', 'Machinery', 'Extrusion & Tooling'],
    organizer: 'Plast Champions Expo Committee & IPMA',
    sourceName: 'Organizer Archive',
    sourceUrl: 'https://www.tradeindia.com',
    lastVerified: '11 Nov 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Polymer Engineering Students', 'Plant Managers', 'Machinery & Tooling Engineers'],
    whatToSee: [
      { step: '01', title: 'Processing Machinery', desc: 'Injection presses and single/twin-screw extrusion setups.' }
    ],
    studentMode: {
      advice: 'Concluded on November 1, 2026 in Vadodara.',
      keyPavilions: ['Machinery & Automation Hall', 'Raw Material Pavilion'],
      networkingTip: 'Review cycle-time optimization formulas.'
    }
  },
  {
    id: 'arch-007',
    title: 'DIEMEX 2026 — International Tooling, Die & Mould Exhibition',
    shortTitle: 'DIEMEX 2026 Pune',
    slug: 'diemex-pune-2026',
    startDate: '2026-10-08',
    endDate: '2026-10-10',
    dateDisplay: 'October 8 – 10, 2026',
    monthYearBadge: 'OCT 2026',
    city: 'Pune',
    state: 'Maharashtra',
    venue: 'Auto Cluster Exhibition Centre, H-Block, Chinchwad, Pune 411019',
    focus: 'Die & mould manufacturing, precision tooling solutions, CNC machining, EDM spark erosion, and hot runners.',
    focusTags: ['Completed Event', 'Die & Mould', 'Precision Tooling', 'Pune Cluster'],
    organizer: 'Auto Cluster Exhibition Centre & Tooling Industry Association',
    sourceName: 'Auto Cluster Official Portal',
    sourceUrl: 'https://www.autocluster.in',
    lastVerified: '11 Nov 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Die & Mould Designers', 'Toolroom Engineers', 'Tooling Students'],
    whatToSee: [
      { step: '01', title: 'Precision Tooling & Hot Runners', desc: 'P20/H13 core-cavity machining and valve-gated manifolds.' }
    ],
    studentMode: {
      advice: 'Concluded October 10, 2026 in Pune.',
      keyPavilions: ['Tooling & Die Mould Pavilion'],
      networkingTip: 'Study core deflection and conformal cooling calculations.'
    }
  },
  {
    id: 'arch-006',
    title: 'KPLEX 2026 — 10th Karnataka Plastics Exhibition',
    shortTitle: 'KPLEX 2026 Bengaluru',
    slug: 'kplex-bengaluru-2026',
    startDate: '2026-09-11',
    endDate: '2026-09-14',
    dateDisplay: 'September 11 – 14, 2026',
    monthYearBadge: 'SEP 2026',
    city: 'Bengaluru',
    state: 'Karnataka',
    venue: 'Bengaluru International Exhibition Centre (BIEC), Tumkur Road, Bengaluru 560073',
    focus: 'South India regional plastics processors, moulding machinery, auxiliary tools, and masterbatch suppliers.',
    focusTags: ['Completed Event', 'KSPA', 'BIEC Bengaluru', 'South Processors'],
    organizer: 'Karnataka State Plastics Association (KSPA)',
    sourceName: 'KSPA Archive',
    sourceUrl: 'https://www.kplex.in',
    lastVerified: '26 Sep 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['South India Processors & Students'],
    whatToSee: [
      { step: '01', title: 'Regional Machinery & Tooling', desc: 'Injection presses and toolroom exhibits.' }
    ],
    studentMode: {
      advice: 'Concluded September 14, 2026 at BIEC Bengaluru.',
      keyPavilions: ['KSPA Regional Pavilion'],
      networkingTip: 'Explore South India processing and tooling tracks.'
    }
  },
  {
    id: 'arch-005',
    title: 'PRS India 2026 — Plastics Recycling Show India',
    shortTitle: 'PRS India 2026 Mumbai',
    slug: 'prs-india-mumbai-2026',
    startDate: '2026-09-01',
    endDate: '2026-09-03',
    dateDisplay: 'September 1 – 3, 2026',
    monthYearBadge: 'SEP 2026',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'Bombay Exhibition Centre (BEC), Goregaon East, Mumbai 400063',
    focus: 'Mechanical recycling machinery, optical sorting, decontamination extruders, and rPET bottle-to-bottle technologies.',
    focusTags: ['Completed Event', 'Crain Communications', 'Polymerupdate', 'rPET Decontamination'],
    organizer: 'Crain Communications & Polymerupdate',
    sourceName: 'PRS India Archive',
    sourceUrl: 'https://www.prseventindia.com',
    lastVerified: '26 Sep 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Recyclers & Packaging Engineers'],
    whatToSee: [
      { step: '01', title: 'Decontamination & Sorting Machinery', desc: 'Optical sorting and melt decontamination units.' }
    ],
    studentMode: {
      advice: 'Concluded September 3, 2026 in Mumbai.',
      keyPavilions: ['Recycling Machinery Hall'],
      networkingTip: 'Study Mechanical & Chemical Recycling lessons.'
    }
  },
  {
    id: 'arch-004',
    title: 'GCPRS 2026 — Global Circular Plastics & Recycling Summit',
    shortTitle: 'GCPRS 2026 New Delhi',
    slug: 'gcprs-delhi-2026',
    startDate: '2026-07-02',
    endDate: '2026-07-05',
    dateDisplay: 'July 2 – 5, 2026',
    monthYearBadge: 'JUL 2026',
    city: 'New Delhi',
    state: 'Delhi NCR',
    venue: 'Pragati Maidan Exhibition Complex, New Delhi 110001',
    focus: 'EPR compliance, post-consumer recycling, municipal waste sorting, and circular plastics policy.',
    focusTags: ['Completed Event', 'AIPMA', 'Circular Economy', 'EPR Policy'],
    organizer: 'AIPMA & CPMA',
    sourceName: 'AIPMA Archive',
    sourceUrl: 'https://www.aipma.net',
    lastVerified: '26 Sep 2026',
    eventType: 'Industry Summit',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Sustainability & Policy Specialists'],
    whatToSee: [
      { step: '01', title: 'EPR Regulatory Panels', desc: 'CPCB guidelines and PCR resin quality framework sessions.' }
    ],
    studentMode: {
      advice: 'Concluded July 5, 2026 in New Delhi.',
      keyPavilions: ['EPR Policy Hub'],
      networkingTip: 'Study India EPR compliance frameworks.'
    }
  },
  {
    id: 'arch-002',
    title: 'Die & Mould India 2026 — 13th International Die & Mould Exhibition',
    shortTitle: 'Die & Mould India 2026',
    slug: 'die-mould-mumbai-2026',
    startDate: '2026-04-21',
    endDate: '2026-04-24',
    dateDisplay: 'April 21 – 24, 2026',
    monthYearBadge: 'APR 2026',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'Bombay Exhibition Centre (BEC), Goregaon East, Mumbai 400063',
    focus: 'Tooling steel metallurgy, 5-axis CNC mold machining, EDM spark erosion, hot runner systems, and injection mould manufacturing.',
    focusTags: ['Completed Event', 'Tooling & Dies', 'TAGMA India', 'CNC Machining'],
    organizer: 'Tool & Gauge Manufacturers Association of India (TAGMA)',
    sourceName: 'TAGMA India Archive',
    sourceUrl: 'https://www.tagmaindia.org',
    lastVerified: '26 Sep 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P1 Regional',
    isAnchorEvent: false,
    idealFor: ['Toolmakers, Mould Designers & CNC Machinists'],
    whatToSee: [
      { step: '01', title: 'Precision CNC Toolroom Machinery', desc: 'Machining of P20 and H13 mold cores.' }
    ],
    studentMode: {
      advice: 'Concluded April 24, 2026 in Mumbai.',
      keyPavilions: ['Tooling Steel Hall', 'CNC & EDM Arena'],
      networkingTip: 'Consult TAGMA publications for precision mold design standards.'
    }
  },
  {
    id: 'arch-003',
    title: 'India Rubber Expo 2026 (IRE 2026)',
    shortTitle: 'IRE 2026 New Delhi',
    slug: 'india-rubber-expo-delhi-2026',
    startDate: '2026-04-07',
    endDate: '2026-04-10',
    dateDisplay: 'April 7 – 10, 2026',
    monthYearBadge: 'APR 2026',
    city: 'New Delhi',
    state: 'Delhi NCR',
    venue: 'Pragati Maidan Exhibition Complex, New Delhi 110001',
    focus: 'Rubber technology, synthetic elastomers, Banbury mixing, silica compounding, and tire manufacturing.',
    focusTags: ['Completed Event', 'AIRIA', 'Rubber Tech', 'Tire Compounding'],
    organizer: 'All India Rubber Industries Association (AIRIA)',
    sourceName: 'AIRIA Archive',
    sourceUrl: 'https://www.indiarubberexpo.in',
    lastVerified: '26 Sep 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P0 Flagship',
    isAnchorEvent: true,
    idealFor: ['Rubber Technologists & Compounders'],
    whatToSee: [
      { step: '01', title: 'Elastomer Compounding Showcase', desc: 'Internal mixing and vulcanization rheometry exhibits.' }
    ],
    studentMode: {
      advice: 'Concluded April 10, 2026 in New Delhi.',
      keyPavilions: ['Rubber Machinery Hall'],
      networkingTip: 'Review vulcanization kinetics and MDR cure curve parameters.'
    }
  },
  {
    id: 'arch-001',
    title: 'PLASTINDIA 2026 — 12th International Plastics Exhibition & Conference',
    shortTitle: 'PLASTINDIA 2026 New Delhi',
    slug: 'plastindia-delhi-2026',
    startDate: '2026-02-05',
    endDate: '2026-02-10',
    dateDisplay: 'February 5 – 10, 2026',
    monthYearBadge: 'FEB 2026',
    city: 'New Delhi',
    state: 'Delhi NCR',
    venue: 'Bharat Mandapam, Pragati Maidan, New Delhi 110001',
    focus: 'Triennial plastics showcase covering polymer raw materials, machinery, moulds, and circular plastics.',
    focusTags: ['Completed Event', 'Triennial Showcase', 'Bharat Mandapam', 'Plastindia Foundation'],
    organizer: 'Plastindia Foundation',
    sourceName: 'Plastindia Foundation Official Archive',
    sourceUrl: 'https://www.plastindia.org',
    lastVerified: '26 Sep 2026',
    eventType: 'Exhibition & Expo',
    priorityBadge: 'P0 Flagship',
    isAnchorEvent: true,
    idealFor: ['Industry Delegates & Polymer Researchers'],
    whatToSee: [
      { step: '01', title: 'Triennial Exhibition Halls', desc: 'Bharat Mandapam halls featuring polymer producers and machinery makers.' }
    ],
    studentMode: {
      advice: 'Concluded February 10, 2026 in New Delhi.',
      keyPavilions: ['Raw Materials Hall', 'Machinery Arena'],
      networkingTip: 'Review conference proceedings on the Plastindia Foundation portal.'
    }
  }
];

// ── 3. HELPER FUNCTIONS ───────────────────────────────────────────────────────
function toIstDateStr(d: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(d)
}

export function computeEventStatus(startDate: string, endDate: string): {
  status: 'Live Today' | 'Upcoming' | 'Past Event'
  badgeText: string
  badgeColor: string
  daysUntil: number
} {
  const now = new Date()
  const start = new Date(startDate + 'T00:00:00+05:30')
  const end = new Date(endDate + 'T23:59:59+05:30')

  if (now >= start && now <= end) {
    return {
      status: 'Live Today',
      badgeText: '● Live Today',
      badgeColor: 'bg-red-50 text-red-700 border border-red-200 animate-pulse font-bold',
      daysUntil: 0
    }
  }

  if (now < start) {
    const diffTime = start.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return {
      status: 'Upcoming',
      badgeText: `In ${diffDays}d`,
      badgeColor: 'bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold',
      daysUntil: diffDays
    }
  }

  return {
    status: 'Past Event',
    badgeText: 'Past Event',
    badgeColor: 'bg-slate-100 text-slate-500 border border-slate-200 font-medium',
    daysUntil: -1
  }
}

export function generateEventGoogleCalendarUrl(event: IndustryEvent): string {
  const startStr = event.startDate.replace(/-/g, '') + 'T090000Z'
  const endStr = event.endDate.replace(/-/g, '') + 'T180000Z'
  const title = encodeURIComponent(event.title)
  const details = encodeURIComponent(`${event.title}\n\nVenue: ${event.venue}\nFocus: ${event.focus}\nOrganizer: ${event.organizer}\nPriority: ${event.priorityBadge || 'P1'}\nReference via PolymerHub of India: https://polymerhubofindia.com/community`)
  const location = encodeURIComponent(event.venue)
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`
}

// ── MASTER COMBINED REGISTRY (18 CURATED INDUSTRY EVENTS: 5 UPCOMING 2027 + 13 CONCLUDED 2026) ──
export const ALL_VERIFIED_INDUSTRY_EVENTS: IndustryEvent[] = [
  ...VERIFIED_INDUSTRY_EVENTS,
  ...ARCHIVED_INDUSTRY_EVENTS
];

export function isEventUpcoming(event: IndustryEvent, asOfDate: Date = new Date()): boolean {
  const asOfStr = toIstDateStr(asOfDate);
  return event.endDate >= asOfStr;
}

export function isEventLive(event: IndustryEvent, asOfDate: Date = new Date()): boolean {
  const asOfStr = toIstDateStr(asOfDate);
  return event.startDate <= asOfStr && event.endDate >= asOfStr;
}

export function isEventConcluded(event: IndustryEvent, asOfDate: Date = new Date()): boolean {
  const asOfStr = toIstDateStr(asOfDate);
  return event.endDate < asOfStr;
}

export function partitionIndustryEvents(events: IndustryEvent[], asOfDate: Date = new Date()): {
  live: IndustryEvent[]
  upcoming: IndustryEvent[]
  concluded: IndustryEvent[]
} {
  const asOfStr = toIstDateStr(asOfDate);
  const live: IndustryEvent[] = [];
  const upcoming: IndustryEvent[] = [];
  const concluded: IndustryEvent[] = [];

  for (const ev of events) {
    if (ev.startDate <= asOfStr && ev.endDate >= asOfStr) {
      live.push(ev);
      upcoming.push(ev);
    } else if (ev.startDate > asOfStr) {
      upcoming.push(ev);
    } else {
      concluded.push(ev);
    }
  }

  // Chronological sort: nearest upcoming first
  upcoming.sort((a, b) => a.startDate.localeCompare(b.startDate));
  // Reverse chronological: most recent concluded first
  concluded.sort((a, b) => b.endDate.localeCompare(a.endDate));

  return { live, upcoming, concluded };
}
