import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xmpafuhnngetgalttoxy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtcGFmdWhubmdldGdhbHR0b3h5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY3MTI0NTIsImV4cCI6MjA2MjI4ODQ1Mn0.24EG24hudVo_zjQpth3LD-diXEejF7TOkUw967WU62A';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);