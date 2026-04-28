import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mhtswtixbrxzzsvlwnef.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1odHN3dGl4YnJ4enpzdmx3bmVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczMzkxMTgsImV4cCI6MjA5MjkxNTExOH0.YJiMIEHQiX24QR4C8ttw-Xg7lX3-BWe8CS_xIgjAcgc';

export const supabase = createClient(supabaseUrl, supabaseKey);