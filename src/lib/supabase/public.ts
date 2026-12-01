import { createClient } from '@supabase/supabase-js'

/**
 * Cookie-free public Supabase client for Static/ISR routes and cached public queries.
 * Avoids calling `cookies()` so Next.js can cache public pages cleanly at the CDN/ISR layer.
 */
export function createPublicClient() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
}
