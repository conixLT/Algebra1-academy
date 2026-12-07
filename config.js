// Supabase project URL and anon/public key only. Never place a service-role key or password here.
window.APP_CONFIG = { supabaseUrl: "", supabaseAnonKey: "" };
if (window.supabase && APP_CONFIG.supabaseUrl && APP_CONFIG.supabaseAnonKey) {
  window.supabaseClient = window.supabase.createClient(APP_CONFIG.supabaseUrl, APP_CONFIG.supabaseAnonKey);
}
