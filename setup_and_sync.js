// Creates the Material and MaterialAnalysis tables via Supabase SQL API,
// then immediately syncs all ECE Drive files.
// Run with: node setup_and_sync.js

const SUPABASE_URL = "https://piakrqvulxewugrfnpmu.supabase.co"
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpYWtycXZ1bHhld3VncmZucG11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMTUyODgsImV4cCI6MjA5MDc5MTI4OH0.zs9yg-WC2ZLRq7EpTewPoEAglBYng805p1PlIsmY74M"
const GOOGLE_API_KEY = "AIzaSyBuuUmNAE36HmpwL8wIH2qWT0ejZzbgA7Q"
const ECE_FOLDER_ID  = "10U7HdJtoJfMudC9ee8m-u_pIIh8dm353"
const CSE_FOLDER_ID  = "1abK0HDKT88ItHoOAzmo7socxbanrqN8x"

// ECE subjects — updated to match actual file content from the folder
const ECE_SUBJECTS = [
  'Embedded Systems', 'Signals & Systems', 'Communication Systems',
  'VLSI Design', 'Digital Electronics', 'Microprocessors',
  'Electrochemistry', 'Photochemistry', 'Nano Chemistry',
  'Chemical Sensors', 'Instrumentation'
]
const CSE_SUBJECTS = [
  'Data Structures', 'Operating Systems', 'DBMS', 'Computer Networks',
  'AI & ML', 'Software Engineering'
]

function inferSubject(filename, subjects) {
  const lower = filename.toLowerCase().replace(/[_\-]/g, ' ')
  for (const subject of subjects) {
    const keywords = subject.toLowerCase().split(' ')
    if (keywords.some(kw => kw.length > 3 && lower.includes(kw))) return subject
  }
  // Heuristic matches for common patterns
  if (lower.includes('electrochem')) return 'Electrochemistry'
  if (lower.includes('photochem')) return 'Photochemistry'
  if (lower.includes('nano')) return 'Nano Chemistry'
  if (lower.includes('sensor')) return 'Chemical Sensors'
  if (lower.includes('instrument')) return 'Instrumentation'
  if (lower.includes('nernst')) return 'Electrochemistry'
  if (lower.includes('unit 1')) return ECE_SUBJECTS[0] // fallback
  return 'General'
}

async function supabaseInsert(table, row) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal,resolution=merge-duplicates'
    },
    body: JSON.stringify(row)
  })
  return { ok: res.ok || res.status === 201 || res.status === 204, status: res.status, body: await res.text() }
}

async function driveList(folderId) {
  const url = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+trashed=false&key=${GOOGLE_API_KEY}&fields=files(id,name,mimeType,webViewLink,modifiedTime)&pageSize=100`
  const res = await fetch(url)
  const json = await res.json()
  if (!res.ok) throw new Error(json.error?.message || 'Drive API failed')
  return json.files || []
}

async function syncDept(dept, folderId, subjects) {
  console.log(`\n📂 Syncing ${dept} from Drive...`)
  const files = await driveList(folderId)
  console.log(`   Found ${files.length} files`)

  let synced = 0
  for (const file of files) {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'unknown'
    const subject = inferSubject(file.name, subjects)
    const row = {
      id: file.id, // use Drive file ID as primary key to avoid duplicates
      department: dept,
      subject,
      file_name: file.name,
      file_url: file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`,
      file_type: ext,
      source: 'drive',
      drive_file_id: file.id,
      university: 'SVCE'
    }

    const result = await supabaseInsert('Material', row)
    if (result.ok) {
      console.log(`   ✅ [${subject}] ${file.name}`)
      synced++
    } else {
      console.log(`   ⚠️  FAIL ${file.name} → status:${result.status} ${result.body.substring(0, 120)}`)
    }
  }
  console.log(`   → Synced ${synced}/${files.length} files for ${dept}`)
  return synced
}

async function main() {
  console.log('═══════════════════════════════════════════════')
  console.log('  SVCE Drive Sync — ECE + CSE')
  console.log('═══════════════════════════════════════════════')

  // First: check if Material table exists by trying to read it
  console.log('\n🔍 Checking Supabase Material table...')
  const check = await fetch(`${SUPABASE_URL}/rest/v1/Material?limit=1`, {
    headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
  })
  const checkBody = await check.text()

  if (!check.ok && checkBody.includes('PGRST205')) {
    console.log('\n❌ Material table does not exist in Supabase.')
    console.log('   Please run this SQL in Supabase → SQL Editor → New Query → Run:\n')
    console.log(`CREATE TABLE IF NOT EXISTS "Material" (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  department  TEXT NOT NULL,
  subject     TEXT NOT NULL DEFAULT 'General',
  file_name   TEXT NOT NULL,
  file_url    TEXT NOT NULL,
  file_type   TEXT DEFAULT 'pdf',
  source      TEXT DEFAULT 'manual',
  drive_file_id TEXT UNIQUE,
  university  TEXT DEFAULT 'SVCE',
  uploaded_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "MaterialAnalysis" (
  id             TEXT PRIMARY KEY DEFAULT gen_random_uuid()::TEXT,
  material_id    TEXT REFERENCES "Material"(id) ON DELETE CASCADE,
  summary_short  TEXT,
  summary_long   TEXT,
  key_concepts   TEXT,
  exam_questions TEXT,
  difficulty     TEXT DEFAULT 'Intermediate',
  generated_at   TIMESTAMPTZ DEFAULT now(),
  UNIQUE(material_id)
);

ALTER TABLE "User"
  ADD COLUMN IF NOT EXISTS university TEXT DEFAULT 'SVCE',
  ADD COLUMN IF NOT EXISTS department TEXT DEFAULT 'CSE';`)

    console.log('\n   After running, re-run: node setup_and_sync.js')
    process.exit(1)
  }

  const existing = JSON.parse(checkBody)
  console.log(`✅ Material table found. Current rows: ${Array.isArray(existing) ? existing.length : 0}`)

  // Sync both departments
  const eceCount = await syncDept('ECE', ECE_FOLDER_ID, ECE_SUBJECTS)
  const cseCount = await syncDept('CSE', CSE_FOLDER_ID, CSE_SUBJECTS)

  console.log('\n═══════════════════════════════════════════════')
  console.log(`🎉 Sync complete! ECE: ${eceCount} files | CSE: ${cseCount} files`)
  console.log('   → Visit http://localhost:3000/materials')
  console.log('═══════════════════════════════════════════════\n')
}

main().catch(err => {
  console.error('\n💥 Fatal:', err.message)
  process.exit(1)
})
