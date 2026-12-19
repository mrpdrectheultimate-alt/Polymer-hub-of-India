import { Metadata } from 'next'
import Link from 'next/link'
import { hasActivePremium } from '@/lib/subscription'
import { 
  Trophy, 
  Clock, 
  Target, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  AlertCircle, 
  Sparkles, 
  Scale, 
  FileText, 
  Download, 
  ExternalLink,
  ShieldCheck,
  GraduationCap,
  Calendar,
  Layers,
  Award,
  HelpCircle,
  Check,
  Lock,
  Unlock
} from 'lucide-react'
import { cookies } from 'next/headers'
import { GATE_CONFIG } from '@/lib/config/gate-config'
import { createClient } from '@/lib/supabase/server'
import { 
  GATE_PYQ_ARCHIVE, 
  GATE_XE_SECTIONS_2027, 
  GATE_PSYCHOMETRICS_GUIDE, 
  GATE_LEGAL_COMPLIANCE, 
  GATE_ADMISSIONS_DIRECTORY
} from '@/lib/data/gate-knowledge-data'
import Footer from '@/components/Footer'
import { PLATFORM_COUNTS } from '@/lib/config/platform-counts'
import { GATE_TIER_FEATURES } from '@/lib/config/premium-features'

export const metadata: Metadata = {
  title: 'GATE XE5 (Polymer Science and Engineering) Knowledge Hub | PolymerHub India',
  description: 'Official GATE XE paper links (2016–2026 where available), syllabus breakdown, formula derivations, scoring psychometrics, and MCQ practice sets for GATE XE5 (formerly XE-F).',
  openGraph: {
    title: 'GATE XE5 (Polymer Science and Engineering) Preparation Portal',
    description: 'Official GATE XE links (2016–2026 where available), syllabus mapping, scoring formulas, and MCQ practice sets. Based on the GATE 2027 syllabus.',
    url: 'https://polymerhubofindia.com/gate-xe-f',
  },
}

const SYLLABUS_SECTIONS = [
  {
    unit: 'Section 1',
    title: 'Chemistry of High Polymers',
    topics: [
      'Monomers, functionality, and degree of polymerization',
      'Step-growth (condensation) polymerization kinetics & Carothers equation',
      'Chain-growth addition polymerization: Free radical, ionic (cationic, anionic) & coordination (Ziegler-Natta)',
      'Living polymerization and narrow molecular weight distributions',
      'Copolymerization kinetics, Mayo-Lewis equation & reactivity ratios (r1, r2)',
      'Block, graft, random, and alternating copolymer architectures',
      'Polymer degradation: Thermal, photo-oxidative, and chemical stabilization mechanisms'
    ]
  },
  {
    unit: 'Section 2',
    title: 'Polymer Characterization & Morphology',
    topics: [
      'Molecular weight averages (Mn, Mw, Mz, Mv) and Polydispersity Index (PDI)',
      'Measurement techniques: End-group analysis, Osmometry, Light scattering, Viscometry & GPC/SEC',
      'Glass transition temperature (Tg) thermodynamics: Free volume theory, Fox equation & Gordon-Taylor',
      'Crystalline melting transition (Tm) and factors affecting crystallinity',
      'Spherulite morphology, lamellar crystallization & Avrami kinetics',
      'Spectroscopic & thermal analysis: DSC, TGA, DMA, TMA, FTIR, and 1H/13C NMR'
    ]
  },
  {
    unit: 'Section 3',
    title: 'Synthesis, Manufacturing & Properties of Polymers',
    topics: [
      'Commodity Thermoplastics: PE (LDPE, LLDPE, HDPE), PP (homo/random/impact), PVC, PS',
      'Engineering Thermoplastics: Polyamides (PA6, PA66), PET, PBT, Polycarbonate, POM (Polyacetal)',
      'High-Performance Polymers: PEEK, PPS, Polysulfone, Fluoropolymers (PTFE, PVDF)',
      'Thermosetting Resins: Epoxy, Phenol-formaldehyde (Bakelite), Unsaturated polyester, Polyurethanes',
      'Elastomers: Natural rubber (cis-1,4-polyisoprene), SBR, NBR, EPDM, Butyl rubber & Silicone'
    ]
  },
  {
    unit: 'Section 4',
    title: 'Polymer Blends & Advanced Composites',
    topics: [
      'Thermodynamics of polymer mixing: Flory-Huggins lattice theory & Hildebrand solubility parameters',
      'Phase morphology of immiscible blends and compatibilization mechanisms',
      'Reinforcements: Continuous and chopped glass fibers, carbon fibers, aramid (Kevlar)',
      'Composite micromechanics: Voigt (iso-strain) & Reuss (iso-stress) Rule of Mixtures',
      'Halpin-Tsai semi-empirical equations and critical fiber aspect ratio (lc/d)',
      'Manufacturing: Hand lay-up, vacuum bagging, resin transfer moulding (RTM) & pultrusion'
    ]
  },
  {
    unit: 'Section 5',
    title: 'Polymer Rheology & Processing Technology',
    topics: [
      'Non-Newtonian melt rheology: Pseudoplastic shear-thinning & Ostwald-de Waele power-law model',
      'Viscoelasticity: Maxwell and Kelvin-Voigt constitutive models, creep & stress relaxation',
      'Single-screw and twin-screw extrusion: Drag flow, pressure flow, and die characteristic operating curves',
      'Injection moulding: 4-stage cycle, PVT diagram, clamp force calculations & defect diagnostics',
      'Blow moulding (extrusion blow & stretch blow) and Thermoforming fundamentals'
    ]
  },
  {
    unit: 'Section 6',
    title: 'Polymer Testing, Standards & Quality Control',
    topics: [
      'Mechanical testing: Tensile (ASTM D638 / ISO 527), Flexural (ASTM D790), Compressive modulus',
      'Impact resistance: Notched Izod (ASTM D256) and Charpy (ISO 179) fracture toughness',
      'Thermal properties: Heat Deflection Temperature (HDT, ASTM D648) & Vicat softening point',
      'Melt Flow Index (MFI, ASTM D1238) and capillary rheometry',
      'Electrical & optical properties: Dielectric breakdown, surface resistivity, and luminous haze (ASTM D1003)'
    ]
  }
]

export default async function GateXeFPage() {
  const cookieStore = await cookies()
  const hasSupabaseCookie = cookieStore
    .getAll()
    .some((c) => c.name.startsWith('sb-'))

  let isPremium = false
  let isLoggedIn = false
  if (hasSupabaseCookie) {
    const supabase = createClient()
    const { data: { session } } = await supabase.auth.getSession()

    if (session?.user) {
      isLoggedIn = true
      const { data: profile } = await supabase
        .from('profiles')
        .select('subscription_status, subscription_end_date')
        .eq('id', session.user.id)
        .single()
      isPremium = hasActivePremium(profile)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 font-sans pb-20">
      
      {/* ─── Top Breadcrumb Header ─── */}
      <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <Link
            href="/"
            className="text-xs font-mono text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1.5 font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <div className="flex items-center gap-2">
            {isPremium ? (
              <span className="text-[11px] font-mono text-amber-900 font-bold bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                ⭐ Premium GATE Access Unlocked
              </span>
            ) : isLoggedIn ? (
              <span className="text-[11px] font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Free Member Active
              </span>
            ) : (
              <Link 
                href="/login?next=/gate-xe-f"
                className="text-[11px] font-mono text-blue-800 font-bold bg-blue-50 hover:bg-blue-100 px-2.5 py-0.5 rounded-full border border-blue-200 flex items-center gap-1 transition-colors"
              >
                Sign in to open older papers &rarr;
              </Link>
            )}
            <span className="text-[11px] font-mono text-blue-800 font-bold bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              GATE {GATE_CONFIG.year} &middot; Paper Code {GATE_CONFIG.paperCode} (formerly {GATE_CONFIG.previousPaperCode})
            </span>
          </div>
        </div>
      </nav>

      {/* ─── Hero Banner ─── */}
      <header className="bg-gradient-to-r from-slate-950 via-[#0A1628] to-slate-900 text-white py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
            <Trophy className="w-4 h-4 text-amber-400" /> GATE XE5 (Polymer Science and Engineering) &middot; formerly XE-F
          </div>

          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight uppercase">
            GATE XE5: Polymer Science &amp; Engineering <br />
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF8A00] via-[#FFFFFF] to-[#16A34A] pb-2 pt-0.5 leading-[1.15]">
              Master Preparation Hub
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl font-light leading-relaxed">
            <strong>GATE XE5 (Polymer Science and Engineering)</strong> (formerly {GATE_CONFIG.previousPaperCode}) for GATE 2027 organized by {GATE_CONFIG.organizingInstitute} supports M.Tech and Ph.D. admissions across IITs and specialist polymer institutes. PolymerHub brings together official GATE paper links, syllabus mappings, and interactive practice sets.
          </p>

          {/* Action CTAs */}
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <Link
              href="/gate-mock"
              className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
            >
              <span>Try the 5-Question Practice Set</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#pyq-archive"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Explore GATE XE Papers</span>
            </a>
            <Link
              href="/formulas"
              className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>{PLATFORM_COUNTS.gateFormulas} GATE Formulas</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ─── Anchor Sub-Navigation ─── */}
      <div className="bg-white border-b border-slate-200 sticky top-12 z-20 shadow-2xs overflow-x-auto whitespace-nowrap">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-4 text-xs font-mono font-bold py-2.5 text-slate-600">
          <a href="#quick-facts" className="hover:text-blue-600 transition-colors">Quick Facts</a>
          <span className="text-slate-300">&bull;</span>
          <a href="#pyq-archive" className="hover:text-blue-600 transition-colors text-blue-600 font-black">GATE XE Papers (2019–2026)</a>
          <span className="text-slate-300">&bull;</span>
          <a href="#code-matrix" className="hover:text-blue-600 transition-colors">2027 XE Codes (XE0-XE9)</a>
          <span className="text-slate-300">&bull;</span>
          <a href="#syllabus" className="hover:text-blue-600 transition-colors">Syllabus Breakdown</a>
          <span className="text-slate-300">&bull;</span>
          <a href="#psychometrics" className="hover:text-blue-600 transition-colors">Score Psychometrics</a>
          <span className="text-slate-300">&bull;</span>
          <a href="#admissions-psu" className="hover:text-blue-600 transition-colors">M.Tech Admissions</a>
          <span className="text-slate-300">&bull;</span>
          <a href="#legal-framework" className="hover:text-blue-600 transition-colors">Paper Links Notice</a>
        </div>
      </div>

      {/* ─── Main Content Container ─── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-16">
        
        {/* ─── 1. Quick Facts Grid ─── */}
        <section id="quick-facts" className="space-y-4">
          <div className="border-b border-slate-200 pb-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              Examination Parameters &middot; {GATE_CONFIG.year} Cycle
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-sm">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Section Weightage</div>
              <div className="text-2xl font-black font-display text-slate-900 mt-1">35 Marks</div>
              <div className="text-xs text-slate-600 mt-1">22 questions (9 of 1 mark, 13 of 2 marks)</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-sm">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Negative Marking</div>
              <div className="text-2xl font-black font-display text-rose-600 mt-1">&minus;1/3 / &minus;2/3</div>
              <div className="text-xs text-slate-600 mt-1">MCQ only; zero penalty for NAT &amp; MSQ</div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-sm">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Exam Window</div>
              <div className="text-base font-bold font-display text-slate-900 mt-1">{GATE_CONFIG.examDatesFormatted}</div>
              <div className="text-xs text-slate-600 mt-1">
                As announced by {GATE_CONFIG.organizingInstitute}; dates liable to change
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border-2 border-slate-900 shadow-sm">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Score Validity</div>
              <div className="text-2xl font-black font-display text-emerald-600 mt-1">3 Years</div>
              <div className="text-xs text-slate-600 mt-1">Valid till March 2030 for GATE 2027</div>
            </div>
          </div>
        </section>

        {/* ─── 2. PYQ Archive (Official Links 2019–2026; 2016–2018 Not Available) ─── */}
        <section id="pyq-archive" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 uppercase">
              GATE XE Papers (2019–2026 Official Links · 2016–2018 Status)
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans max-w-4xl">
            Links go to the official GATE sites. PolymerHub does not host the papers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GATE_PYQ_ARCHIVE.map((pyq) => {
              const hasWorkingPaper = Boolean(pyq.officialQuestionPaperPdfUrl)
              const isSample = pyq.year >= 2025 && hasWorkingPaper
              const isUnlocked = isSample || isLoggedIn

              return (
                <div
                  key={pyq.year}
                  id={`pyq-${pyq.year}`}
                  className="bg-white rounded-2xl border-2 border-slate-900 p-5 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-black text-xl text-slate-900">
                        GATE {pyq.year}
                      </span>
                      <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-300">
                        OI: {pyq.organizingInstitute}
                      </span>
                      {isSample && (
                        <span className="font-mono text-[9px] font-black uppercase px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-300">
                          Free Preview
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold">
                      <span className="text-slate-500">{pyq.legacySectionCode}</span>
                      <span className="text-slate-300">&rarr;</span>
                      <span className="text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                        {pyq.canonicalSectionCode}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {pyq.polymerSectionStartPage !== null && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                        <FileText className="w-3 h-3 text-blue-600" />
                        <span>Polymer section starts on page {pyq.polymerSectionStartPage}</span>
                        {pyq.answerKeyStartPage !== null && (
                          <span className="text-blue-500 font-normal">&middot; Key p.{pyq.answerKeyStartPage}</span>
                        )}
                      </div>
                    )}
                    {pyq.keyFocusAreas.length > 0 ? (
                      <>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                          Topics Appearing in Polymer Section (XE-F):
                        </span>
                        <ul className="text-xs text-slate-700 space-y-1">
                          {pyq.keyFocusAreas.map((area, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-blue-600 font-bold">&bull;</span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : hasWorkingPaper ? (
                      <p className="text-xs text-slate-500 italic">
                        Official paper is a scanned PDF; open the PDF at page {pyq.polymerSectionStartPage} to read the Polymer Science section directly.
                      </p>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-mono font-bold flex-wrap gap-2">
                    <span className="text-slate-500">
                      {pyq.questionsCount !== null && pyq.marksTotal !== null
                        ? `${pyq.questionsCount} Questions · ${pyq.marksTotal} Marks`
                        : `Section ${pyq.legacySectionCode}`}
                    </span>

                    {!hasWorkingPaper ? (
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg border border-slate-200 text-[11px] font-medium">
                        Official PDF not available on the current GATE portal
                      </span>
                    ) : isUnlocked ? (
                      <div className="flex items-center gap-2 flex-wrap">
                        {pyq.officialQuestionPaperPdfUrl && (
                          <a
                            href={pyq.officialQuestionPaperPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg border border-slate-300 flex items-center gap-1 transition-colors"
                          >
                            <FileText className="w-3 h-3 text-slate-600" /> Paper PDF
                          </a>
                        )}
                        {pyq.officialAnswerKeyPdfUrl ? (
                          <a
                            href={pyq.officialAnswerKeyPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg border border-emerald-200 flex items-center gap-1 transition-colors"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Answer Key
                          </a>
                        ) : (
                          <span className="px-2.5 py-1 bg-slate-50 text-slate-600 rounded-lg border border-slate-200 text-[11px] font-medium">
                            Answer key: not on the official portal
                          </span>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={`/signup?next=/gate-xe-f#pyq-${pyq.year}`}
                        className="px-3 py-1 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold rounded-lg border border-amber-300 flex items-center gap-1.5 transition-colors shadow-2xs"
                      >
                        <Lock className="w-3 h-3 text-amber-600" />
                        <span>Sign Up to Download</span>
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Locked Member Banner if not logged in */}
          {!isLoggedIn && (
            <div className="bg-gradient-to-r from-slate-950 via-[#0A1628] to-slate-900 text-white rounded-3xl p-6 sm:p-8 border-2 border-slate-900 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Organised XE5 Study Archive
                </div>
                <h3 className="font-display font-black text-xl text-white uppercase">
                  Organised GATE XE5 Archive &amp; Progress Tracking
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-sans max-w-xl leading-relaxed">
                  Create a free account to open the organised XE archive: direct links, polymer-section page numbers and progress tracking.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href="/signup?next=/gate-xe-f#pyq-archive"
                  className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:translate-y-[-1px]"
                >
                  Sign Up Free &rarr;
                </Link>
                <Link
                  href="/login?next=/gate-xe-f#pyq-archive"
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all border border-white/20"
                >
                  Log In
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* ─── 3. Re-Codification Matrix: 2026 vs 2027 XE Sections ─── */}
        <section id="code-matrix" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 uppercase">
              GATE 2027 Engineering Sciences (XE) Sectional Structure
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              IIT Madras has restructured Section codes from alphabetical (XE-A..XE-I) to numeric (XE0..XE9), integrating Textile Engineering (TF) as XE9.
            </p>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0A1628] text-white font-mono uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="p-3.5">2027 Code</th>
                    <th className="p-3.5">Legacy Code</th>
                    <th className="p-3.5">Discipline Name</th>
                    <th className="p-3.5">Marks</th>
                    <th className="p-3.5">Role</th>
                    <th className="p-3.5">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {GATE_XE_SECTIONS_2027.map((sec) => (
                    <tr 
                      key={sec.code2027}
                      className={sec.code2027 === 'XE5' ? 'bg-amber-50/70 font-semibold' : 'hover:bg-slate-50 transition-colors'}
                    >
                      <td className="p-3.5 font-mono font-black text-blue-700">
                        {sec.code2027}
                      </td>
                      <td className="p-3.5 font-mono text-slate-500">
                        {sec.legacyCode}
                      </td>
                      <td className="p-3.5 font-display font-bold text-slate-900">
                        {sec.name}
                        {sec.code2027 === 'XE5' && (
                          <span className="ml-2 text-[10px] font-mono px-2 py-0.5 bg-amber-400 text-slate-950 rounded-full font-bold uppercase">
                            PolymerHub Primary
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 font-mono text-slate-700">
                        {sec.marks} Marks
                      </td>
                      <td className="p-3.5 font-mono">
                        {sec.isCompulsory ? (
                          <span className="text-red-700 font-bold bg-red-50 px-2 py-0.5 rounded border border-red-200">
                            Compulsory
                          </span>
                        ) : (
                          <span className="text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                            Optional (Choose 2)
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-slate-600 text-[11px] leading-relaxed max-w-xs">
                        {sec.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ─── 4. Detailed 6-Unit Official Syllabus ─── */}
        <section id="syllabus" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 uppercase">
              Official Syllabus Breakdown (6 Core Units)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Every topic is mapped directly to lessons and formulas in PolymerHub.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SYLLABUS_SECTIONS.map((sec) => (
              <div
                key={sec.unit}
                className="bg-white rounded-2xl border-2 border-slate-900 p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-black px-2.5 py-1 rounded bg-blue-100 text-blue-800 border border-blue-200">
                    {sec.unit}
                  </span>
                  <h3 className="font-display font-bold text-base text-slate-900">
                    {sec.title}
                  </h3>
                </div>

                <ul className="space-y-1.5 pt-1 text-xs text-slate-700 font-sans">
                  {sec.topics.map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">&bull;</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 5. Marks, Normalization & Scoring Psychometrics ─── */}
        <section id="psychometrics" className="space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 uppercase">
              Marks, Cutoffs &amp; Standardized Scoring Psychometrics
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Understanding the official mathematical formulations behind raw marks, qualifying thresholds, and the 1000-point GATE score.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Qualifying Cutoff Formula */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-sm space-y-3">
              <span className="font-mono text-xs font-bold text-blue-700 uppercase tracking-wide block">
                1. General Qualifying Marks (Mq)
              </span>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-xs font-bold text-slate-900">
                Mq = max(25, min(40, &mu; + &sigma;))
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                {GATE_PSYCHOMETRICS_GUIDE.qualifyingMarksGeneral.explanation}
              </p>
            </div>

            {/* Reserved Category Quota */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-sm space-y-3">
              <span className="font-mono text-xs font-bold text-purple-700 uppercase tracking-wide block">
                2. Category Adjustments
              </span>
              <div className="space-y-1 text-center font-mono text-xs font-bold">
                <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                  OBC-NCL / EWS = 0.90 &times; Mq
                </div>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                  SC / ST / PwD = 0.67 &times; Mq
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                {GATE_PSYCHOMETRICS_GUIDE.qualifyingMarksReserved.explanation}
              </p>
            </div>

            {/* 1000-Point GATE Score */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-sm space-y-3">
              <span className="font-mono text-xs font-bold text-emerald-700 uppercase tracking-wide block">
                3. Standardized Score (S)
              </span>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center font-mono text-xs font-bold text-slate-900">
                S = Sq + (St - Sq) &times; [(M - Mq) / (Mt - Mq)]
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Sq = 350, St = 900. Score is computed out of 1000 and valid for <strong>3 years</strong> from result announcement.
              </p>
            </div>
          </div>
        </section>

        {/* ─── 6. Postgraduate M.Tech Admissions Directory ─── */}
        <section id="admissions-psu" className="space-y-6">
          <div className="border-b border-slate-200 pb-3 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 uppercase">
              Postgraduate M.Tech Admissions Directory
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Examples of IIT and ICT postgraduate polymer programs accepting GATE scores. Check each institute&apos;s linked official admissions or department page for accepted GATE papers and eligibility.
            </p>
            <p className="text-xs text-slate-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
              Eligible M.Tech students may receive a monthly scholarship (₹12,400/month as listed on the{' '}
              <a
                href="https://pgscholarship.aicte.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-800 underline hover:text-emerald-950 inline-flex items-center gap-1"
              >
                official AICTE PG Scholarship page
                <ExternalLink className="w-3 h-3" />
              </a>
              , subject to admission to an approved full-time programme and eligibility norms); conditions apply.
            </p>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <h3 className="font-display font-bold text-lg text-slate-900 uppercase">
                Premier M.Tech Programs (IITs &amp; ICT)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {GATE_ADMISSIONS_DIRECTORY.map((adm) => (
                <div key={adm.institute} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <strong className="text-sm font-display text-slate-900">{adm.institute}</strong>
                    <a
                      href={adm.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-blue-700 font-bold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Official Admissions / Brochure</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="text-xs text-blue-700 font-medium">{adm.programName} ({adm.degree})</div>
                  <div className="text-[11px] text-slate-600">{adm.department}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 7. Paper Hosting Notice ─── */}
        <section id="legal-framework" className="pt-2">
          <p className="text-xs text-slate-600 font-sans border-t border-slate-200 pt-4">
            {GATE_LEGAL_COMPLIANCE.copyrightAct1957Policy.policyStatement}
          </p>
        </section>

        {/* ─── 8. Access Tiers Matrix (Demo vs Free vs Premium) ─── */}
        <section className="space-y-4">
          <div className="border-b border-slate-200 pb-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              Access Tiers &middot; Transparent Membership Structure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Free Demo Tier */}
            <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-base text-slate-900">Demo Trial</span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded">No Account</span>
              </div>
              <ul className="text-xs text-slate-600 space-y-2">
                {GATE_TIER_FEATURES.guest.map((feat) => (
                  <li key={feat.label} className={`flex items-start gap-1.5 ${feat.available ? '' : 'text-slate-400'}`}>
                    {feat.available ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    )}
                    <span>{feat.label}</span>
                  </li>
                ))}
              </ul>
              <Link href="/gate-mock" className="block text-center py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono font-bold text-xs uppercase rounded-xl transition-colors">
                Try 5-Q Demo &rarr;
              </Link>
            </div>

            {/* Free Student Tier */}
            <div className="bg-white border-2 border-blue-600 rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-blue-600 text-white font-mono text-[9px] font-bold px-3 py-0.5 rounded-bl-lg uppercase">
                Free Signup
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-base text-blue-950">Student Member</span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-blue-50 text-blue-700 rounded border border-blue-200">Free Account</span>
              </div>
              <ul className="text-xs text-slate-700 space-y-2">
                {GATE_TIER_FEATURES.freeAccount.map((feat) => (
                  <li key={feat.label} className={`flex items-start gap-1.5 ${feat.available ? '' : 'text-slate-400'}`}>
                    {feat.available ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    )}
                    <span>{feat.label}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup?next=/gate-xe-f" className="block text-center py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs uppercase rounded-xl transition-colors shadow-sm">
                Sign Up Free &rarr;
              </Link>
            </div>

            {/* Premium Tier */}
            <div className="bg-gradient-to-b from-[#0A1628] to-slate-950 text-white border-2 border-amber-500 rounded-2xl p-5 shadow-md space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 font-mono text-[9px] font-black px-3 py-0.5 rounded-bl-lg uppercase tracking-wider">
                Premium Plan
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-base text-amber-400">Premium</span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-amber-400/20 text-amber-300 rounded border border-amber-400/30">Plan</span>
              </div>
              <ul className="text-xs text-slate-200 space-y-2">
                {GATE_TIER_FEATURES.premium.map((feat) => (
                  <li key={feat.label} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{feat.label}</span>
                  </li>
                ))}
              </ul>
              <Link href="/upgrade" className="block text-center py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase rounded-xl transition-all shadow-md">
                Get Premium &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* ─── 9. Action Banner ─── */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border-2 border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
              Ready to test your GATE XE5 knowledge?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              Try the 5-question guest demo (untimed, MCQs only) or create a free account for the 30-question timed MCQ practice set with &minus;1/3 &amp; &minus;2/3 negative marking. Practice questions are not yet expert-reviewed.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/gate-mock"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Start Practice Mock</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://t.me/polymerhubofindia"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Telegram Group 🎯</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </main>

      <div className="mt-16">
        <Footer showTrustBar />
      </div>

    </div>
  )
}
