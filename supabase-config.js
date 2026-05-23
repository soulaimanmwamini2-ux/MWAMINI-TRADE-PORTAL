// Global Supabase Initialization Configuration
const SUPABASE_URL = "https://zwqpjedsbapflejitehi.supabase.co";
// Replace the placeholder below with your exact long anon/public key string from settings
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3cXBqZWRzYmFwZmxlaml0ZWhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzNzE0NTcsImV4cCI6MjA5NDk0NzQ1N30.QRvwHzBjgzho9ckk-hlk3xwmeNp1CH4BEBOA-mQt3so";

try {
    const configOptions = {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    };

    if (typeof supabase !== 'undefined' && supabase.createClient) {
        window.supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, configOptions);
    } else if (typeof window.supabaseJS !== 'undefined') {
        window.supabase = window.supabaseJS.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, configOptions);
    } else {
        console.error("Supabase CDN library script wrapper was missing at execution runtime.");
    }
} catch (e) {
    console.error("Failed to initialize database client connection:", e);
}
