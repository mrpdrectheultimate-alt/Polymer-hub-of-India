// src/lib/data/gate-knowledge-data.ts
// Canonical GATE India Knowledge Base & PYQ Registry (2019–2026 official links; 2016–2018 status) for PolymerHub of India
// Adheres strictly to Option A: Official repository links + 100% original pedagogical solutions

export interface GateExamYearInfo {
  year: number
  organizingInstitute: string
  officialWebsiteUrl: string
  paperDownloadUrl: string
  answerKeyDownloadUrl: string
  examDates: string[]
  examDatesFormatted: string
  resultDate: string
  notes: string
  primaryPolymerPaperCode: string
  mappedCanonicalCode: string
}

export interface GateSectionMapping {
  legacyCode: string
  code2027: string
  name: string
  marks: number
  questionsCount: number
  isCompulsory: boolean
  description: string
}

export interface GateEligibilityItem {
  qualifyingDegree: string
  eligibleProgressionYear: string
  description: string
}

export interface GatePyqPaperItem {
  year: number
  organizingInstitute: string
  legacySectionCode: string
  canonicalSectionCode: string
  sectionName: string
  marksTotal: number | null
  questionsCount: number | null
  officialQuestionPaperPdfUrl: string | null
  officialAnswerKeyPdfUrl: string | null
  polymerSectionStartPage: number | null
  answerKeyStartPage: number | null
  keyFocusAreas: string[]
  verifiedStatus: 'official_verified' | 'paper_only' | 'not_on_portal'
}

export interface GateAdmissionProgram {
  institute: string
  department: string
  degree: string
  programName: string
  acceptedGatePapers: string[]
  monthlyStipend: string
  websiteUrl: string
}

export interface GatePsuRecruiter {
  organization: string
  shortName: string
  category: 'Maharatna' | 'Navratna' | 'Strategic Research / Defense'
  roleTitle: string
  typicalGateDisciplines: string[]
  officialPortalUrl: string
  advisoryNote: string
}

// ─── 1. HISTORICAL EXAMINATION CYCLES & PYQ REGISTRY (2019–2026 OFFICIAL; 2016–2018 STATUS) ────
// In reverse chronological order: 2026 -> 2025 -> 2024 ... -> 2016

export const GATE_PYQ_ARCHIVE: GatePyqPaperItem[] = [
  {
    year: 2026,
    organizingInstitute: 'IIT Guwahati',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: 35,
    questionsCount: 22,
    officialQuestionPaperPdfUrl: 'https://gate2026.iitg.ac.in/doc/download/2026/QPs/XE.pdf',
    officialAnswerKeyPdfUrl: 'https://gate2026.iitg.ac.in/doc/download/2026/Keys/XE_Keys.pdf',
    polymerSectionStartPage: 73,
    answerKeyStartPage: 3,
    keyFocusAreas: [
      'Butyl rubber synthesis & Norrish-Smith (Trommsdorff) gel effect',
      'Step-growth polyester molar mass at 99.6% conversion & Mark-Houwink constant',
      'PVC plasticization, Fox Tg equation, and PP/Nylon 66 compatibilizers',
      'Maxwell viscoelastic stress relaxation & single-screw open-discharge throughput'
    ],
    verifiedStatus: 'official_verified'
  },
  {
    year: 2025,
    organizingInstitute: 'IIT Roorkee',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: 35,
    questionsCount: 22,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2025/XE2025.pdf',
    officialAnswerKeyPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2025_Key/XE_Keys.pdf',
    polymerSectionStartPage: 70,
    answerKeyStartPage: 4,
    keyFocusAreas: [
      'Dilute solution viscometry, Mark-Houwink law, & unperturbed chain dimensions',
      'PET glycolysis depolymerization & monomer reactivity ratios (r1, r2)',
      'Semi-crystalline density fraction & sulfur vulcanization crosslink stoichiometry',
      'Injection moulding gate pressure profiles & extruder zone functions'
    ],
    verifiedStatus: 'official_verified'
  },
  {
    year: 2024,
    organizingInstitute: 'IISc Bengaluru',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: 35,
    questionsCount: 22,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2024/XE24S6.pdf',
    officialAnswerKeyPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2024/XEFinalAnswerKey.pdf',
    polymerSectionStartPage: 72,
    answerKeyStartPage: 3,
    keyFocusAreas: [
      'Free-radical copolymerization kinetics & polyamide-66 reaction stoichiometry',
      'Three-parameter Carreau shear-thinning model & Kelvin-Voigt viscoelasticity',
      'Die swell elastic recovery, MFI vs MW/viscosity, & PVC stabilizer compounding',
      'Fox miscible blend Tg (PPO/PS) & unidirectional CFRP elastic modulus'
    ],
    verifiedStatus: 'official_verified'
  },
  {
    year: 2023,
    organizingInstitute: 'IIT Kanpur',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: 35,
    questionsCount: 22,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2023/xe_2023.pdf',
    officialAnswerKeyPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2023/XE_ANS_GATE2023.pdf',
    polymerSectionStartPage: 66,
    answerKeyStartPage: 3,
    keyFocusAreas: [
      'Ziegler-Natta catalysts, atactic polystyrene synthesis, & lipase ester cleavage',
      'Melt creep recovery, single-screw extruder mass output, & PVDF cooling crystallinity',
      'Rubber curatives (dicumyl peroxide), PVDF/ABS compatibilization, & Tg ranking',
      'Mark-Houwink viscometry, bimodal Mw calculation, & unidirectional GFRP modulus'
    ],
    verifiedStatus: 'official_verified'
  },
  {
    year: 2022,
    organizingInstitute: 'IIT Kharagpur',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: 35,
    questionsCount: 22,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2022/xe_2022.pdf',
    officialAnswerKeyPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2022/xe_2022.pdf',
    polymerSectionStartPage: 84,
    answerKeyStartPage: 3,
    keyFocusAreas: [
      'Interfacial Nylon-66 synthesis, redox initiation at 5°C, & adipic acid functionality',
      'DMA phase angle modulus relation, relaxation time (η/G), & DSC crystallinity',
      'Fox plasticizer Tg lowering, composite thermal conductivity, & rule of mixtures',
      'Discontinuous vs continuous processing & characteristic polymer IR stretches'
    ],
    verifiedStatus: 'official_verified'
  },
  {
    year: 2021,
    organizingInstitute: 'IIT Bombay',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: null,
    questionsCount: null,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2021/xe_2021.pdf',
    officialAnswerKeyPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/Answer_keys2021/xe_2021_merged.pdf',
    polymerSectionStartPage: 65,
    answerKeyStartPage: 7,
    keyFocusAreas: [],
    verifiedStatus: 'official_verified'
  },
  {
    year: 2020,
    organizingInstitute: 'IIT Delhi',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: null,
    questionsCount: null,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2020/xe_2020.pdf',
    officialAnswerKeyPdfUrl: null,
    polymerSectionStartPage: 29,
    answerKeyStartPage: null,
    keyFocusAreas: [],
    verifiedStatus: 'paper_only'
  },
  {
    year: 2019,
    organizingInstitute: 'IIT Madras',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: null,
    questionsCount: null,
    officialQuestionPaperPdfUrl: 'https://gate2027.iitm.ac.in/static/doc/download/2019/xe_2019.pdf',
    officialAnswerKeyPdfUrl: null,
    polymerSectionStartPage: 28,
    answerKeyStartPage: null,
    keyFocusAreas: [],
    verifiedStatus: 'paper_only'
  },
  {
    year: 2018,
    organizingInstitute: 'IIT Guwahati',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: null,
    questionsCount: null,
    officialQuestionPaperPdfUrl: null,
    officialAnswerKeyPdfUrl: null,
    polymerSectionStartPage: null,
    answerKeyStartPage: null,
    keyFocusAreas: [],
    verifiedStatus: 'not_on_portal'
  },
  {
    year: 2017,
    organizingInstitute: 'IIT Roorkee',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: null,
    questionsCount: null,
    officialQuestionPaperPdfUrl: null,
    officialAnswerKeyPdfUrl: null,
    polymerSectionStartPage: null,
    answerKeyStartPage: null,
    keyFocusAreas: [],
    verifiedStatus: 'not_on_portal'
  },
  {
    year: 2016,
    organizingInstitute: 'IISc Bengaluru',
    legacySectionCode: 'XE-F',
    canonicalSectionCode: 'XE5',
    sectionName: 'Polymer Science and Engineering',
    marksTotal: null,
    questionsCount: null,
    officialQuestionPaperPdfUrl: null,
    officialAnswerKeyPdfUrl: null,
    polymerSectionStartPage: null,
    answerKeyStartPage: null,
    keyFocusAreas: [],
    verifiedStatus: 'not_on_portal'
  }
]

// ─── 2. SECTIONAL TAXONOMY & RE-CODIFICATION MATRIX (2026 vs 2027) ────────────

export const GATE_XE_SECTIONS_2027: GateSectionMapping[] = [
  {
    legacyCode: 'XE-A',
    code2027: 'XE0',
    name: 'Engineering Mathematics',
    marks: 15,
    questionsCount: 11,
    isCompulsory: true,
    description: 'Compulsory foundation section covering Linear Algebra, Calculus, Differential Equations, Complex Variables, Probability and Statistics, and Numerical Methods.'
  },
  {
    legacyCode: 'XE-B',
    code2027: 'XE1',
    name: 'Fluid Mechanics',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering Fluid Properties, Fluid Statics, Kinematics, Bernoulli Equation, Boundary Layer Theory, and Dimensional Analysis.'
  },
  {
    legacyCode: 'XE-C',
    code2027: 'XE2',
    name: 'Materials Science',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering Crystal Geometry, Phase Diagrams, Diffusion, Mechanical Behavior, Electronic Properties, and Ceramic/Composite Materials.'
  },
  {
    legacyCode: 'XE-D',
    code2027: 'XE3',
    name: 'Solid Mechanics',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering Stresses & Strains, Mohr Circle, Beam Deflection, Torsion of Shafts, Energy Methods, and Buckling of Columns.'
  },
  {
    legacyCode: 'XE-E',
    code2027: 'XE4',
    name: 'Thermodynamics',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering First and Second Laws of Thermodynamics, Entropy, Pure Substances, Vapor and Gas Power Cycles, and Psychrometry.'
  },
  {
    legacyCode: 'XE-F',
    code2027: 'XE5',
    name: 'Polymer Science and Engineering',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Primary PolymerHub focus area: High polymer chemistry, morphology, synthesis, blends, advanced composites, rheology, processing, and ASTM/ISO quality testing.'
  },
  {
    legacyCode: 'XE-G',
    code2027: 'XE6',
    name: 'Food Technology',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering Food Chemistry, Microbiology, Food Processing Operations, Preservation, and Packaging.'
  },
  {
    legacyCode: 'XE-H',
    code2027: 'XE7',
    name: 'Atmospheric and Oceanic Sciences',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering Atmospheric Physics, Climatology, Ocean Dynamics, Tropical Meteorology, and Climate Modeling.'
  },
  {
    legacyCode: 'XE-I',
    code2027: 'XE8',
    name: 'Energy Science',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Optional section covering Renewable Energy Systems, Solar, Wind, Biomass, Nuclear, Energy Storage, Fuel Cells, and Energy Conservation.'
  },
  {
    legacyCode: 'TF (Standalone)',
    code2027: 'XE9',
    name: 'Textile Engineering and Fibre Science',
    marks: 35,
    questionsCount: 22,
    isCompulsory: false,
    description: 'Integrated into XE in 2027: Textile Fibres, Yarn Manufacture, Fabric Formation, Chemical Processing, and Textile Testing.'
  }
]

// ─── 3. STATISTICAL PSYCHOMETRICS & FORMULAS ──────────────────────────────────

export const GATE_PSYCHOMETRICS_GUIDE = {
  qualifyingMarksGeneral: {
    formulaLatex: 'M_q = \\max\\left(25,\\; \\min\\left(40,\\; \\mu + \\sigma\\right)\\right)',
    explanation: 'General qualifying cutoff is dynamically bounded between 25 and 40 marks, or the sum of mean (μ) and standard deviation (σ) of all candidates.'
  },
  qualifyingMarksReserved: {
    obcFormulaLatex: 'M_{OBC-NCL / EWS} = 0.9 \\times M_q',
    scStFormulaLatex: 'M_{SC / ST / PwD} = \\frac{2}{3} \\times M_q \\approx 0.67 \\times M_q',
    explanation: 'Official statutory quota concessions as formulated by NCB-GATE.'
  },
  gateScoreFormula: {
    formulaLatex: 'S = S_q + (S_t - S_q) \\frac{M - M_q}{\\bar{M}_t - M_q}',
    variables: [
      { symbol: 'S', meaning: 'Standardized GATE Score (ranges up to 1000 points)' },
      { symbol: 'M', meaning: 'Actual marks obtained by candidate (normalized if multi-session)' },
      { symbol: 'M_q', meaning: 'General category qualifying marks for that paper' },
      { symbol: '\\bar{M}_t', meaning: 'Mean marks of top 0.1% or top 10 candidates (whichever is larger)' },
      { symbol: 'S_q', meaning: 'Benchmark qualifying score baseline (fixed at 350 points)' },
      { symbol: 'S_t', meaning: 'Benchmark top-tier score (fixed at 900 points)' }
    ],
    scoreValidity: 'Exactly 3 years from date of result announcement.'
  }
}

// ─── 4. STATUTORY & LEGAL COMPLIANCE POSITION ─────────────────────────────────

export const GATE_LEGAL_COMPLIANCE = {
  copyrightAct1957Policy: {
    policyStatement: 'PolymerHub does not host or sell the papers.'
  }
}

// ─── 5. ADMISSION MATRIX: PREMIER IIT & ICT POLYMER PROGRAMS ─────────────────

export const GATE_ADMISSIONS_DIRECTORY: GateAdmissionProgram[] = [
  {
    institute: 'IIT Delhi',
    department: 'Department of Materials Science and Engineering (DMSE)',
    degree: 'M.Tech / Ph.D.',
    programName: 'Polymer Science and Technology',
    acceptedGatePapers: [],
    monthlyStipend: 'Check official department & PG admissions page',
    websiteUrl: 'https://mse.iitd.ac.in/'
  },
  {
    institute: 'IIT Kharagpur',
    department: 'Rubber Technology Centre (RTC)',
    degree: 'M.Tech / Ph.D.',
    programName: 'Rubber Technology',
    acceptedGatePapers: [],
    monthlyStipend: 'Check official department & PG admissions page',
    websiteUrl: 'https://www.iitkgp.ac.in/department/RT'
  },
  {
    institute: 'IIT Roorkee',
    department: 'Department of Polymer and Process Engineering (Saharanpur Campus)',
    degree: 'M.Tech',
    programName: 'Polymer Science and Engineering',
    acceptedGatePapers: [],
    monthlyStipend: 'Check official department portal',
    websiteUrl: 'https://ppe.iitr.ac.in/'
  },
  {
    institute: 'ICT Mumbai',
    department: 'Department of Polymer and Surface Engineering',
    degree: 'M.Tech / M.E. / Ph.D. Tech',
    programName: 'Polymer Engineering and Technology',
    acceptedGatePapers: [],
    monthlyStipend: 'Check official department page',
    websiteUrl: 'https://www.ictmumbai.edu.in/dept_polymer.aspx'
  }
]

// ─── 6. PSU RECRUITMENT DIRECTORY (GATE XE & CHEMICAL / MECHANICAL) ───────────

export const GATE_PSU_RECRUITERS: GatePsuRecruiter[] = [
  {
    organization: 'Indian Oil Corporation Limited',
    shortName: 'IOCL',
    category: 'Maharatna',
    roleTitle: 'Graduate Apprentice / Engineers (Petrochemical Operations)',
    typicalGateDisciplines: ['CH', 'ME', 'XE (Selected specialized notices)'],
    officialPortalUrl: 'https://iocl.com',
    advisoryNote: 'Regularly recruits for Panipat and Paradip petrochemical polymer complexes.'
  },
  {
    organization: 'GAIL (India) Limited',
    shortName: 'GAIL',
    category: 'Maharatna',
    roleTitle: 'Executive Trainee (Petrochemical Plant Operations)',
    typicalGateDisciplines: ['CH', 'ME', 'IN'],
    officialPortalUrl: 'https://gailonline.com',
    advisoryNote: 'Primary operator of the Pata (UP) petrochemical gas cracker complex manufacturing HDPE & LLDPE.'
  },
  {
    organization: 'Hindustan Petroleum Corporation Limited',
    shortName: 'HPCL',
    category: 'Maharatna',
    roleTitle: 'Officer Trainee (Chemical / Petrochemicals)',
    typicalGateDisciplines: ['CH', 'ME'],
    officialPortalUrl: 'https://hindustanpetroleum.com',
    advisoryNote: 'Expanding refining-to-petrochemical integration and polymer testing labs.'
  },
  {
    organization: 'Defence Research and Development Organisation',
    shortName: 'DRDO',
    category: 'Strategic Research / Defense',
    roleTitle: 'Scientist "B" (DMSRDE Kanpur)',
    typicalGateDisciplines: ['CH', 'CY', 'ME', 'XE (Materials / Polymer)'],
    officialPortalUrl: 'https://rac.gov.in',
    advisoryNote: 'Directly develops ballistic aramid armors, stealth composite coatings, and high-temp elastomers.'
  },
  {
    organization: 'Bhabha Atomic Research Centre',
    shortName: 'BARC',
    category: 'Strategic Research / Defense',
    roleTitle: 'Scientific Officer (OCES / DGFS Program)',
    typicalGateDisciplines: ['CH', 'ME', 'CY', 'MT'],
    officialPortalUrl: 'https://barconlineexam.in',
    advisoryNote: 'Radiation-crosslinked polymers, polymer membrane fuel cells, and nuclear glovebox shielding.'
  }
]
