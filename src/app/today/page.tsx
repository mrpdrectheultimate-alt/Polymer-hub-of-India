import { Metadata } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import { Newspaper } from 'lucide-react'
import TodayDashboard from '@/components/TodayDashboard'
import MarketSparkline from '@/components/MarketSparkline'
import {
  TODAY_CURATED_UPDATES,
  DEFAULT_TICKER_DATA,
  DEFAULT_EXECUTIVE_DIGEST,
  INDIAN_POLYMER_PRICES,
  isVerifiedArticleItem,
  type TickerBenchmarkItem,
  type PolymerPriceIndex,
  type OnThisDayInfo,
  type ExecutiveDigestInfo,
} from '@/lib/data/today-updates'

interface DBUpdate {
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

interface MarketSnapshotPayload {
  dateLabel?: string
  tickerData?: TickerBenchmarkItem[]
  polymerPrices?: PolymerPriceIndex[]
  onThisDay?: OnThisDayInfo
  executiveDigest?: ExecutiveDigestInfo
}

// Always fetch latest daily_updates and market snapshot live
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Daily Polymer Intelligence & Market Spot Benchmarks | PolymerHub India',
  description: 'Curated daily polymer engineering updates, Indian domestic resin spot prices, BIS quality standards, EPR compliance policies, and bioplastics R&D news.',
  openGraph: {
    title: 'Daily Polymer Intelligence | PolymerHub India',
    description: 'Real-time petrochem spot benchmarks, EPR policies, biopolymers R&D & syllabus-connected industry briefs.',
    url: 'https://polymerhubofindia.com/today',
    siteName: 'PolymerHub India',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&h=630&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Daily Polymer Intelligence & Petrochemical Spot Market',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daily Polymer Intelligence | PolymerHub India',
    description: 'Curated Indian plastic manufacturing updates, spot benchmarks, and R&D research.',
    images: ['https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&h=630&auto=format&fit=crop&q=80'],
  },
}

function LiveTicker({
  tickerData,
  dateLabel,
}: {
  tickerData: TickerBenchmarkItem[]
  dateLabel?: string
}) {
  if (!tickerData || tickerData.length === 0) return null

  return (
    <div className="bg-[#070F1E] border-b-2 border-slate-900 overflow-hidden h-11 flex items-center select-none">
      <div className="bg-[#F5C518] text-slate-950 font-mono text-xs font-black px-4 h-full flex items-center gap-1.5 flex-shrink-0 border-r-2 border-slate-900 uppercase tracking-widest z-10 shadow-md">
        <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
        Indicative Benchmarks
      </div>
      <div className="overflow-hidden flex-1">
        <div className="flex animate-ticker whitespace-nowrap items-center">
          {[...tickerData, ...tickerData].map((item, i) => (
            <div key={i} className="font-mono text-xs text-slate-300 font-medium px-6 border-r border-white/10 flex items-center gap-2">
              <span className="text-white font-bold">{item.name}</span>
              <span className="text-amber-400 font-bold">{item.price}</span>
              <span className={`font-bold text-[10px] ${item.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>{item.change}</span>
              <span className="text-[10px] text-slate-400">Indicative · {item.source} ({item.date})</span>
              <MarketSparkline isUp={item.isUp} points={item.points} width={64} height={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default async function TodayPage() {
  const supabase = createPublicClient()

  // Fetch published news stories + latest DB-driven market snapshot in parallel (cookie-free ISR)
  const [{ data: updatesData }, { data: snapshotRows }] = await Promise.all([
    supabase
      .from('daily_updates')
      .select('*')
      .eq('is_published', true)
      .neq('source_name', 'POLYMERHUB_MARKET_SNAPSHOT_V1')
      .order('published_at', { ascending: false }),
    supabase
      .from('daily_updates')
      .select('full_body, publish_date')
      .eq('source_name', 'POLYMERHUB_MARKET_SNAPSHOT_V1')
      .eq('is_published', true)
      .order('publish_date', { ascending: false })
      .limit(1),
  ])

  let snapshot: MarketSnapshotPayload = {}
  const rawBody = snapshotRows?.[0]?.full_body
  if (rawBody) {
    try {
      snapshot = JSON.parse(rawBody) as MarketSnapshotPayload
    } catch {
      snapshot = {}
    }
  }

  const tickerData = (snapshot.tickerData?.length ? snapshot.tickerData : DEFAULT_TICKER_DATA)
    .filter((item) => Boolean(item.source?.trim() && item.date?.trim()))
  const polymerPrices = (snapshot.polymerPrices?.length ? snapshot.polymerPrices : INDIAN_POLYMER_PRICES)
    .filter((item) => Boolean(item.source?.trim() && item.date?.trim()))
  const onThisDay = snapshot.onThisDay?.sourceUrl ? snapshot.onThisDay : null
  const executiveDigest = snapshot.executiveDigest || DEFAULT_EXECUTIVE_DIGEST

  const rawList = (updatesData && updatesData.length > 0)
    ? (updatesData as unknown as DBUpdate[])
    : TODAY_CURATED_UPDATES

  const items = rawList
    .filter((item) => isVerifiedArticleItem(item))
    .map((item) => ({
    id: item.id,
    headline: item.headline,
    summary: item.summary,
    source_name: item.source_name,
    source_url: item.source_url,
    image_url: item.image_url,
    image_credit: item.image_credit || null,
    visual_type: item.visual_type || null,
    rights_class: item.rights_class || null,
    category: item.category,
    region: (item.region || 'Global') as 'India' | 'Global' | 'Regional',
    related_lesson_slug: item.related_lesson_slug,
    related_subject_slug: item.related_subject_slug,
    published_at: item.published_at,
    publish_date: item.publish_date,
    is_featured: item.is_featured
  }))

  const dateStr = new Date().toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase()

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 pb-20 overflow-x-hidden">
      <LiveTicker tickerData={tickerData} dateLabel={snapshot.dateLabel} />

      {/* ── Hero Header: Midnight Navy with Indian Tricolor Accent ── */}
      <section className="bg-[#0A1628] text-white py-14 px-4 sm:px-6 border-b-2 border-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1">
              <Newspaper className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-white/90">
                Daily Polymer Intelligence &middot; {dateStr}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight uppercase">
              What Happened Today in <br />
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF8A00] via-[#FFFFFF] to-[#16A34A] pb-2 pt-0.5 leading-[1.15]">
                Plastics &amp; Polymers
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
              Curated daily news from Indian manufacturing, EPR policy and global polymer research, with a source link on every story.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 self-stretch md:self-end">
            <div className="bg-white/10 border border-white/15 px-4 py-2.5 rounded-2xl text-center flex-1 md:flex-initial">
              <span className="font-display text-2xl font-bold text-amber-400 block">{items.length}</span>
              <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider">Stories Live</span>
            </div>
            <div className="bg-white/10 border border-white/15 px-4 py-2.5 rounded-2xl text-center flex-1 md:flex-initial">
              <span className="font-display text-2xl font-bold text-emerald-400 block">24/7</span>
              <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider">Industry news</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Dashboard Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <TodayDashboard
          initialItems={items}
          polymerPrices={polymerPrices}
          onThisDay={onThisDay}
          executiveDigest={executiveDigest}
        />
      </main>
    </div>
  )
}
