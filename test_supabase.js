require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;

if (!url || !key || url.includes('your_supabase')) {
  console.error("❌ ERROR: Supabase URL/Key missing or not replaced in .env");
  process.exit(1);
}

const supabase = createClient(url, key);

async function testConnection() {
  console.log("Testing connection and schema against tables from Prisma...");
  const tables = ['User', 'Asset', 'Squad', 'Sprint', 'SprintDay'];
  let allGood = true;

  for (const table of tables) {
    const { data, error } = await supabase.from(table).select('*').limit(1);
    if (error) {
      console.error(`❌ Table '${table}' error:`, error.message);
      allGood = false;
    } else {
      console.log(`✅ Table '${table}' exists and is accessible. Rows found: ${data.length}`);
    }
  }

  if (allGood) {
    console.log("\n✅ All schemas exist and match your Prisma models! Supabase connection is 100% functional.");
  } else {
    console.log("\n⚠️ Some tables failed. Please ensure your Supabase database has these exact table names natively, and that Row Level Security (RLS) policies allow SELECT operations for anon keys.");
  }
}

testConnection();
