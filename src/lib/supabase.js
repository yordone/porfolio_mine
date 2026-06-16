import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Missing Supabase URL or Anon Key. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file.");
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

export async function uploadFile(file, folder) {
  const fileExt = file.name.split('.').pop();
  const fileName = `${folder}/${Math.random()}.${fileExt}`;
  
  const { error } = await supabase.storage.from('portfolio').upload(fileName, file, { upsert: true });
  if (error) throw error;
  
  const { data } = supabase.storage.from('portfolio').getPublicUrl(fileName);
  return data.publicUrl;
}
