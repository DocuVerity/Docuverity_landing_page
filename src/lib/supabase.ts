import { createClient } from '@supabase/supabase-js';

const defaultUrl = 'https://bxonewyjfimthuiuzpsh.supabase.co';
const defaultAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4b25ld3lqZmltdGh1aXV6cHNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMxMzg5ODgsImV4cCI6MjEwODcxNDk4OH0.IGIH968LyHiOHgudxv7jfGUTX3VxBhfONX-jAVRoWdE';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || defaultUrl;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || defaultAnonKey;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
