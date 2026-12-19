// src/app/privacy/page.tsx — Enterprise Privacy Policy & Data Protection Charter
import Link from 'next/link'
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Privacy Policy & Data Security Charter | PolymerHub',
  description: 'Privacy and data handling policies of PolymerHub of India, detailing data collection, user rights, and contact channels.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 pb-20">
      
      {/* Header Banner */}
      <div className="bg-[#0A1628] text-white py-16 px-4 sm:px-6 border-b-2 border-slate-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Privacy Policy
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Privacy Policy &amp; Data Security Charter
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl font-light">
            Last Updated: August 2026 &middot; Version 2.4 &middot; Governed under the laws of the Republic of India.
          </p>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 space-y-12">
        
        {/* Core Principles Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-base mb-1">Encrypted by Design</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              All student data is encrypted at rest (AES-256) and in transit (TLS 1.3).
            </p>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-base mb-1">Zero Third-Party Ads</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              We never sell your contact info or search history to advertiser data brokers.
            </p>
          </div>

          <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-base mb-1">Student Data Ownership</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Export your study progress, quiz notes, and portfolio anytime with one click.
            </p>
          </div>
        </div>

        {/* Section 1 */}
        <section className="bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <span className="text-blue-600 font-mono text-base">01.</span> Information We Collect
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We collect the minimum amount of personal data necessary to deliver your polymer engineering curriculum and provide AI Tutor services:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Account Credentials:</strong> Email address, name, college affiliation, and graduation year.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Learning Analytics:</strong> Lesson completion timestamps, quiz scores, formula bookmarking, and simulator parameters.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Billing Data:</strong> Transaction tokens processed via RBI-authorized payment gateways (Razorpay). PolymerHub does not store credit/debit card numbers on its servers.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Landing Page &amp; Launch Waitlist:</strong> When joining our pre-launch waitlist via <code className="text-blue-600 font-mono">/launch</code> or <code className="text-blue-600 font-mono">/landing</code>, we collect your email address, engineering track/persona (Student, GATE Aspirant, Plant Engineer, Academician), referral source, and registration timestamp. This information is used solely to issue your priority queue position and launch notifications. We do not sell or lease waitlist contact lists to third-party marketing brokers.</span>
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <span className="text-blue-600 font-mono text-base">02.</span> How We Use and Protect Data
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Data collected is used to provide educational content, calculate practice scores, operate rate limits, and deliver AI Tutor responses. We do not share learner profiles with recruiters. We will ask for your explicit opt-in before ever doing so.
          </p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
            <p className="font-bold text-slate-800">Third-Party Service Providers (Who Receives Data):</p>
            <p className="text-slate-600">&bull; <strong>Supabase:</strong> Hosts user authentication, learner profiles, curriculum progress, quiz records, and AI rate-limit counters.</p>
            <p className="text-slate-600">&bull; <strong>Netlify:</strong> Hosts the web application and serverless API routes, processing standard HTTP request headers and client IP addresses for delivery and guest rate limiting.</p>
            <p className="text-slate-600">&bull; <strong>Razorpay:</strong> Processes one-time pass payments and refunds. PolymerHub receives payment IDs and order metadata; card/UPI credentials remain with Razorpay.</p>
            <p className="text-slate-600">&bull; <strong>Google Gemini &amp; OpenRouter:</strong> Receive the prompts you enter into the AI Tutor (along with any active lesson excerpt) in order to generate responses. Avoid entering sensitive personal or confidential information in chat prompts.</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-2">
            <p className="font-bold text-slate-800">Data Retention &amp; Security Safeguards:</p>
            <p className="text-slate-600">&bull; <strong>How Long We Keep Data:</strong> Account profiles and learning progress are retained while your account remains active and deleted upon account erasure request. Payment, order, and refund records are retained as needed for accounting, tax, and dispute resolution. Guest IP and AI fair-use rate-limit counters use automated expiry windows (60 seconds / 24 hours).</p>
            <p className="text-slate-600">&bull; Row-Level Security (RLS) policies on database tables enforcing user-boundary isolation.</p>
            <p className="text-slate-600">&bull; Automated per-minute and daily rate limiting on AI Tutor endpoints and TLS cryptographic transport.</p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <span className="text-blue-600 font-mono text-base">03.</span> Student Rights &amp; Data Erasure
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Under India&apos;s Digital Personal Data Protection Act (DPDP Act 2023), you hold complete rights over your educational records:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Right to Access &amp; Summary:</strong> Request a complete summary of personal data being processed, learning records, and identity disclosures.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Right to Correction:</strong> Edit or update your college affiliation, profile name, and portfolio projects at any time from your profile dashboard.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Right to Erasure:</strong> Request permanent deletion of your account, test logs, and personal identifiers by contacting our data protection officer.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Right to Data Portability:</strong> Request an export of your learning trajectory and saved study notes in machine-readable JSON format.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Right to Withdraw Consent:</strong> You may withdraw your processing consent at any time via account settings or written grievance request.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span><strong>Right to Nominate (DPDP Sec 14):</strong> In accordance with Section 14 of the DPDP Act 2023, you hold the right to nominate another individual who, in the event of death or incapacity, shall exercise your Data Principal rights.</span>
            </li>
          </ul>
        </section>

        {/* Section 4: Minor Data & Student Protection (DPDP Act Sec 9) */}
        <section className="bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <span className="text-blue-600 font-mono text-base">04.</span> Protection of Minors &amp; Students (DPDP Act Sec 9)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            PolymerHub serves polytechnic, diploma, and undergraduate engineering students across India, some of whom may be under 18 years of age. For younger learners and minors:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Zero Behavioral Tracking &amp; Targeted Ads:</strong> PolymerHub does not track children&apos;s online behavior or serve targeted advertisements under any circumstances.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Harm Prevention Guarantee:</strong> We do not undertake any processing of personal data that is likely to cause any detrimental effect on the well-being of a student or minor.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <span><strong>Parental / Guardian Inquiries:</strong> Parents or guardians may review, correct, or request deletion of their child&apos;s educational records by contacting our Grievance Redressal Desk.</span>
            </li>
          </ul>
        </section>

        {/* Section 5: Cookies & Local Storage Architecture */}
        <section id="cookies" className="bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 scroll-mt-24">
          <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <span className="text-blue-600 font-mono text-base">05.</span> Cookie &amp; Storage Architecture
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We use strictly necessary and preference cookies as described below:
          </p>
          <div className="overflow-x-auto text-xs">
            <table className="w-full border-collapse border border-slate-200">
              <thead className="bg-slate-50 text-slate-900 font-mono font-bold">
                <tr>
                  <th className="border border-slate-200 p-2 text-left">Cookie / Token</th>
                  <th className="border border-slate-200 p-2 text-left">Category</th>
                  <th className="border border-slate-200 p-2 text-left">Purpose &amp; Expiration</th>
                </tr>
              </thead>
              <tbody className="text-slate-600 divide-y divide-slate-200">
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">sb-*-auth-token</td>
                  <td className="p-2">Essential</td>
                  <td className="p-2">Encrypted Supabase JWT session authentication token (Session / 7 Days).</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">ph_guest_evaluator</td>
                  <td className="p-2">Essential</td>
                  <td className="p-2">Stores 24-hour instant guest pass for faculty and institutional evaluators (24 Hours).</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">ph_guest_ai_count</td>
                  <td className="p-2">Rate-Limiting</td>
                  <td className="p-2">Tracks anonymous guest AI queries (up to 10 queries) to prevent denial-of-service and fair usage (24 Hours).</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">polymerhub_cookie_consent</td>
                  <td className="p-2">Preferences</td>
                  <td className="p-2">Preserves user cookie preference selection in LocalStorage (1 Year).</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">ph_cookie_consent</td>
                  <td className="p-2">Preferences</td>
                  <td className="p-2">Synchronizes cookie preference settings via secure HTTP cookie for SSR rendering (1 Year).</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">ph_waitlist_pos</td>
                  <td className="p-2">Waitlist Engine</td>
                  <td className="p-2">Stores waitlist queue position for landing page participants (30 Days).</td>
                </tr>
                <tr>
                  <td className="p-2 font-mono font-semibold text-slate-900">polymerhub_launch_session</td>
                  <td className="p-2">Interactive Demo</td>
                  <td className="p-2">Temporarily retains non-gated interactive calculator parameters and defect diagnostic selections on the landing page (Session).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 6: Grievance Contact */}
        <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border-2 border-slate-900 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Grievance Contact
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            Grievance Contact &amp; Privacy Requests
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
            To request access, correction, export, or deletion of your personal data under India&apos;s Digital Personal Data Protection Act, 2023 (or to raise any privacy concern), reach our grievance contact below:
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-slate-300 bg-slate-800/80 p-5 rounded-xl border border-slate-700">
            <div className="space-y-1.5">
              <p className="text-slate-400 font-bold uppercase text-[10px]">Grievance Contact Details:</p>
              <p><strong>Name:</strong> Mr. L.P.K. Naidu</p>
              <p><strong>Role:</strong> Founder</p>
              <p><strong>Platform:</strong> Polymer Hub of India (NextGen India)</p>
            </div>
            <div className="space-y-1.5">
              <p className="text-slate-400 font-bold uppercase text-[10px]">Contact &amp; Statutory Timelines:</p>
              <p><strong>Grievance Email:</strong> <a href="mailto:grievance@polymerhubofindia.com" className="text-amber-400 hover:underline">grievance@polymerhubofindia.com</a></p>
              <p><strong>Support Desk:</strong> <a href="mailto:support@polymerhubofindia.com" className="text-blue-400 hover:underline">support@polymerhubofindia.com</a></p>
              <p><strong>Statutory Acknowledgment:</strong> Within 24 Hours</p>
              <p><strong>Final Resolution:</strong> Within 15 Working Days</p>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed font-light">
            If your grievance is not resolved within the statutory period, you have the legal right under Section 13 of the DPDP Act 2023 to escalate your complaint to the <strong>Data Protection Board of India (DPBI)</strong>.
          </p>
        </section>

      </div>
    </div>
  )
}
