import { createClient } from '@supabase/supabase-js';
const url = "https://kcnfokgbwglyslefcjm.supabase.co";
const key = "sb_publishable_IludnWOyxTcsneeH8PaaUw_Cy-RBWT1";

console.log("URL:", url);
console.log("Key length:", key?.length);

const supabase = createClient(url, key);

async function test() {
  try {
    const { data, error } = await supabase.from('profile').select('*');
    if (error) {
      console.error("Supabase error:", error);
    } else {
      console.log("Success! Data:", data);
    }
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

test();
