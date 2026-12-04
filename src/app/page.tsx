import HomePageClient from '@/components/HomePageClient'
import { getRealSignupCount } from '@/lib/data/platform-stats'

// Refresh real signup telemetry periodically via ISR without sacrificing edge speed
export const revalidate = 300

export default async function HomePage() {
  const realSignupCount = await getRealSignupCount()
  return <HomePageClient realSignupCount={realSignupCount} />
}
