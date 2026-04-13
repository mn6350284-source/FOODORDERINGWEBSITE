// ============================================
// SUPABASE CONFIGURATION WITH AUTH
// ============================================

// Your Supabase Project Details
const SUPABASE_URL = 'https://wwathrzglxwpevzcqqnx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind3YXRocnpnbHh3cGV2emNxcW54Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5NzI2ODAsImV4cCI6MjA5MTU0ODY4MH0.BPR1l23hFlYTjDb2_0hpeI-1EjZS-CmujxQ3fAtKS78';

// Initialize Supabase Client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

console.log('✅ Supabase initialized successfully');

// Test connection and auth
async function testSupabaseConnection() {
    try {
        // Test database connection
        const { data, error } = await supabase.from('products').select('count');
        if (error) throw error;
        console.log('✅ Supabase database connection successful');
        
        // Check auth session
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
            console.log('✅ User session found:', session.user.email);
        } else {
            console.log('ℹ️ No active session');
        }
        
        return true;
    } catch (error) {
        console.error('❌ Supabase connection failed:', error.message);
        return false;
    }
}

// Call test on load
testSupabaseConnection();
