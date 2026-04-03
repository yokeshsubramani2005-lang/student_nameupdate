import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL!
// Check for service keys first (since you are bypassing RLS), then fallback to anon key
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseKey) {
  console.warn("Supabase URL or Key is missing from environment variables.")
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '')
