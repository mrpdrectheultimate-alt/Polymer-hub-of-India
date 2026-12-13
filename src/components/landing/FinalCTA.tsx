import { Sparkles, MessageCircle, Send } from 'lucide-react'
import WaitlistForm from './WaitlistForm'
import { PLATFORM_COUNTS } from '@/lib/config/platform-counts'

export default function FinalCTA({ realSignupCount }: { realSignupCount?: number }) {
  return (
    <section className="bg-gradient-to-b from-white via-blue-50/40 to-white py-24 sm:py-32 text-slate-900 relative overflow-hidden border-t border-slate-200">
      
      {/* Subtle Luminous Radial Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        {/* Top Priority Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-bold uppercase tracking-wider shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Priority Launch Access &middot; Zero Cost Core
        </div>

        {/* Master Heading */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display text-slate-950 tracking-tight leading-tight">
          Claim your priority spot on India&apos;s polymer knowledge ecosystem.
        </h2>

        {/* Subtitle */}
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
          Join students, GATE XE5 (Polymer Science and Engineering) aspirants, and shop-floor engineers across India. Reserve your priority waitlist spot, get instant community access, and follow upcoming syllabus releases.
        </p>

        {/* Integrated Centered Waitlist Form Container */}
        <div className="pt-2 max-w-2xl mx-auto">
          <WaitlistForm source="final_cta" centered realSignupCount={realSignupCount} />
        </div>

        {/* Alternative Community Links */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://whatsapp.com/channel/0029Vb9GCBDGU3BNTFEMeR3l"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-mono font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
            <span>Join WhatsApp Channel</span>
          </a>

          <a
            href="https://t.me/polymerhubofindia"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-mono font-bold text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-300 transition-all text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs"
          >
            <Send className="w-4 h-4 text-blue-600" />
            <span>Join GATE Mastermind</span>
          </a>
        </div>

        {/* Bottom Feature Micro-Badges */}
        <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-slate-600">
          <span>📚 {PLATFORM_COUNTS.lessons} Lessons</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span>🎓 {PLATFORM_COUNTS.subjects} Subjects</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span>🧬 100+ 3D Models</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span>🔧 {PLATFORM_COUNTS.industrialCalculators} Engineering Calculators</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <span>🎯 GATE XE5 Ready</span>
        </div>

      </div>
    </section>
  )
}
