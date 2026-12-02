// creates the supabase client
// grab that database
const SUPABASE_URL = 'https://uotvpwnsjftnslmawnck.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_khMgFT3HLofq37mqebM5ww_UjYhVu3Y'
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)