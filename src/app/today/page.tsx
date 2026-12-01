import { Metadata } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import { Newspaper } from 'lucide-react'
import TodayDashboard from '@/components/TodayDashboard'
import MarketSparkline from '@/components/MarketSparkline'
import { TODAY_CURATED_UPDATES } from '@/lib/data/today-updates'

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

// Revalidate every hour
export const revalidate = 3600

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

const TICKER_DATA = [
  { name: 'Reliance Repol PP', price: '₹102.80/kg', change: '+0.1%', isUp: true, points: [101.0, 101.2, 101.6, 102.1, 102.5, 102.7, 102.8] },
  { name: 'Reliance Relene HDPE', price: '₹108.20/kg', change: '+0.1%', isUp: true, points: [106.4, 106.6, 107.1, 107.5, 107.9, 108.1, 108.2] },
  { name: 'GAIL G-Lex LLDPE', price: '₹104.20/kg', change: '+0.2%', isUp: true, points: [102.5, 102.7, 103.1, 103.4, 103.8, 104.0, 104.2] },
  { name: 'Finolex PVC K-67', price: '₹85.90/kg', change: '+0.1%', isUp: true, points: [84.1, 84.3, 84.8, 85.2, 85.6, 85.8, 85.9] },
  { name: 'Reliance Relpet PET', price: '₹100.10/kg', change: '+0.2%', isUp: true, points: [98.1, 98.4, 98.9, 99.3, 99.7, 99.9, 100.1] },
  { name: 'SABIC Lexan PC', price: '₹228.60/kg', change: '+0.1%', isUp: true, points: [226.0, 226.3, 226.9, 227.5, 228.1, 228.4, 228.6] },
  { name: 'BASF Ultramid PA6', price: '₹259.00/kg', change: '+0.1%', isUp: true, points: [256.1, 256.4, 257.0, 257.8, 258.4, 258.8, 259.0] },
  { name: 'LG Chem ABS', price: '₹150.60/kg', change: '+0.1%', isUp: true, points: [148.4, 148.6, 149.1, 149.6, 150.1, 150.4, 150.6] },
  { name: 'Circular rPET Flakes', price: '₹85.10/kg', change: '+0.4%', isUp: true, points: [82.3, 82.6, 83.2, 83.8, 84.4, 84.8, 85.1] },
  { name: 'Circular rHDPE Granules', price: '₹81.60/kg', change: '+0.4%', isUp: true, points: [78.8, 79.1, 79.6, 80.3, 80.9, 81.3, 81.6] },
  { name: 'Brent Crude Oil', price: '$84.50/bbl', change: '+0.2%', isUp: true, points: [83.45, 83.60, 83.85, 83.95, 84.20, 84.35, 84.50] },
  { name: 'CPCB EPR Credit (Cat-I)', price: '₹3,310/ton', change: '+0.6%', isUp: true, points: [3190, 3210, 3240, 3260, 3280, 3290, 3310] },
]

function LiveTicker({ dateLabel }: { dateLabel?: string }) {
  const displayDate = dateLabel || new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  return (
    <div className="bg-[#070F1E] border-b-2 border-slate-900 overflow-hidden h-11 flex items-center select-none">
      <div className="bg-[#F5C518] text-slate-950 font-mono text-xs font-black px-4 h-full flex items-center gap-1.5 flex-shrink-0 border-r-2 border-slate-900 uppercase tracking-widest z-10 shadow-md">
        <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
        Indicative Spot Benchmarks ({displayDate})
      </div>
      <div className="overflow-hidden flex-1">
        <div className="flex animate-ticker whitespace-nowrap items-center">
          {[...TICKER_DATA, ...TICKER_DATA].map((item, i) => (
            <div key={i} className="font-mono text-xs text-slate-300 font-medium px-6 border-r border-white/10 flex items-center gap-2">
              <span className="text-white font-bold">{item.name}</span>
              <span className="text-amber-400 font-bold">{item.price}</span>
              <span className={`font-bold text-[10px] ${item.isUp ? 'text-emerald-400' : 'text-rose-400'}`}>{item.change}</span>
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

  // Fetch all daily updates that are published (cookie-free ISR)
  const { data: updatesData } = await supabase
    .from('daily_updates')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false })

  const rawList = (updatesData && updatesData.length > 0)
    ? (updatesData as unknown as DBUpdate[])
    : TODAY_CURATED_UPDATES

  const items = rawList.map((item) => ({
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
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase()

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 pb-20 overflow-x-hidden">
      <LiveTicker />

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
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#FF8A00] via-[#FFFFFF] to-[#16A34A] pb-2.5 pt-0.5 leading-[1.15]">
                Plastics &amp; Polymers
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
              Curated daily breakthroughs in Indian manufacturing, EPR policies, biopolymer patents, and global research &mdash; connected directly to your B.Tech syllabus.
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
              <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider">Verified News</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Dashboard Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-20">
        <TodayDashboard initialItems={items} />
      </main>
    </div>
  )
}
