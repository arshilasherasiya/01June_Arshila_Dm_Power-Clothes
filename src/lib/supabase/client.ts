import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function isSupabaseBrowserConfigured(): boolean {
  return !!(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl !== 'your_supabase_url' &&
    supabaseUrl.startsWith('http')
  );
}

export function createBrowserSupabaseClient() {
  if (!isSupabaseBrowserConfigured()) return null;
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
