import Link from 'next/link'
import { Flame, ArrowRight, Newspaper } from 'lucide-react'
import { TODAY_CURATED_UPDATES, isVerifiedArticleItem } from '@/lib/data/today-updates'

export default function IndustrySection() {
  // Only surface dispatches with a verified article-path URL and publish date, without spot-price tables on /launch.
  const featuredNews = TODAY_CURATED_UPDATES.filter(
    (item) => isVerifiedArticleItem(item) && !/₹|\$\d/.test(`${item.headline} ${item.summary}`)
  ).slice(0, 3)

  return (
    <section id="industry" className="py-20 sm:py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono font-bold uppercase tracking-wider mb-3">
              <Flame className="w-3.5 h-3.5 text-rose-600" /> Industry &amp; Policy Coverage
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display text-slate-950 tracking-tight leading-tight">
              Daily Polymer &amp; Policy Intelligence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 font-sans max-w-2xl leading-relaxed">
              Engineering does not happen in a vacuum. Track Indian CPCB EPR regulations, FSSAI packaging updates, and processing innovations mapped straight to lessons.
            </p>
          </div>

          <Link
            href="/today"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs uppercase tracking-wider shadow-sm transition-all self-start md:self-auto shrink-0"
          >
            <span>Full Today Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Non-price Curated Daily News Grid (Single verified source banner links to /today) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-blue-600" /> Policy &amp; Processing Dispatches
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Curriculum Mapped &middot; Date &amp; Source Listed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredNews.map((news) => (
              <div
                key={news.id}
                className="bg-white border-2 border-slate-200 rounded-2xl p-5 hover:border-blue-500 hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                      {news.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {news.publish_date} &middot; {news.source_name}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-950 group-hover:text-blue-600 transition-colors leading-snug">
                    {news.headline}
                  </h3>

                  <p className="text-xs text-slate-600 font-sans mt-2 line-clamp-3 leading-relaxed">
                    {news.summary}
                  </p>
                </div>

                <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <a
                    href={news.source_url || '/today'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-blue-600 truncate max-w-[180px] underline"
                  >
                    Source: {news.source_name.split('&')[0].trim()} &nearr;
                  </a>
                  <Link href="/today" className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform shrink-0">
                    Read on /today &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
