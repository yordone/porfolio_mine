import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);

async function check() {
  const { data: profile } = await supabase.from('profile').select('*');
  const { data: projects } = await supabase.from('projects').select('*');
  console.log("Profile data:", JSON.stringify(profile, null, 2));
  console.log("Projects data:", JSON.stringify(projects, null, 2));
}

check();
