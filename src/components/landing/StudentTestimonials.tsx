import { MessageSquare, Layers } from 'lucide-react'

export default function StudentTestimonials() {
  const proofCards = [
    {
      role: 'B.Tech Polymer Technology Student',
      context: 'Semester Exam & Viva Preparation',
      summary: 'Structured curriculum across 19 subjects with interactive 3D molecular viewers and step-by-step formula derivations.',
      focus: 'Curriculum & 3D Visuals',
    },
    {
      role: 'GATE XE5 Aspirant',
      context: 'Competitive Examination Practice',
      summary: 'Dedicated GATE XE5 (formerly XE-F) syllabus coverage, official PYQ paper links (where available), and a 5-Q/30-Q MCQ practice set (not yet expert-reviewed).',
      focus: 'GATE XE5 Practice Arena',
    },
    {
      role: 'Injection Moulding Process Engineer',
      context: 'Shop-Floor Reference & Estimators',
      summary: 'Interactive clamp tonnage and mould cooling calculators alongside defect troubleshooting checklists.',
      focus: 'Engineering Solvers & Diagnostics',
    },
  ]

  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-blue-600" /> Who PolymerHub Is Built For
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-slate-950 tracking-tight">
            Designed for core learning workflows in polymer engineering.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 font-sans leading-relaxed">
            Structured around the study and reference needs of polymer science students, diploma trainees, and processing engineers.
          </p>
        </div>

        {/* 3 Use-Case Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {proofCards.map((card) => (
            <div
              key={card.role}
              className="bg-slate-50 rounded-3xl border-2 border-slate-200 p-8 flex flex-col justify-between hover:border-blue-500 hover:shadow-xl transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] font-bold uppercase px-2.5 py-1 rounded-md bg-blue-100/70 text-blue-800 border border-blue-200">
                    {card.focus}
                  </span>
                  <Layers className="w-4 h-4 text-blue-600" />
                </div>

                <div className="text-slate-900 mb-6">
                  <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed">
                    {card.summary}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <div className="font-display font-bold text-sm text-slate-950">
                  {card.role}
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                  {card.context}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
