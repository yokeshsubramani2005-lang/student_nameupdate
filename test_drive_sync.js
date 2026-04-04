// Test script — verifies Drive sync works and checks Supabase Material table
// Run with: node test_drive_sync.js

const SUPABASE_URL = "https://piakrqvulxewugrfnpmu.supabase.co"
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpYWtycXZ1bHhld3VncmZucG11Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMTUyODgsImV4cCI6MjA5MDc5MTI4OH0.zs9yg-WC2ZLRq7EpTewPoEAglBYng805p1PlIsmY74M"
const GOOGLE_API_KEY = "AIzaSyBuuUmNAE36HmpwL8wIH2qWT0ejZzbgA7Q"
const ECE_FOLDER_ID  = "10U7HdJtoJfMudC9ee8m-u_pIIh8dm353"

const ECE_SUBJECTS = [
  'Embedded Systems', 'Signals & Systems', 'Communication Systems',
  'VLSI Design', 'Digital Electronics', 'Microprocessors'
]

function inferSubject(filename, subjects) {
  const lower = filename.toLowerCase().replace(/[_\-]/g, ' ')
  for (const subject of subjects) {
    const keywords = subject.toLowerCase().split(' ')
    if (keywords.some(kw => kw.length > 3 && lower.includes(kw))) return subject
  }
  return 'General'
}

async function supabaseReq(path, method = 'GET', body = null) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1${path}`, {
    method,
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': method === 'POST' ? 'return=representation' : ''
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  })
  const text = await res.text()
  try { return { ok: res.ok, status: res.status, data: JSON.parse(text) } }
  catch { return { ok: res.ok, status: res.status, data: text } }
}

async function main() {
  console.log('\n🔍 STEP 1: Check if Material table exists in Supabase...')
  const tableCheck = await supabaseReq('/Material?limit=1')
  if (!tableCheck.ok) {
    if (JSON.stringify(tableCheck.data).includes('does not exist') ||
        JSON.stringify(tableCheck.data).includes('42P01')) {
      console.log('❌ Material table does NOT exist yet.')
      console.log('   → Run the SQL migration in Supabase SQL Editor first!')
      console.log('   → See: C:\\Users\\yokes\\.gemini\\antigravity\\brain\\22b3c308-c039-4331-be87-0296584520d1\\supabase_migration.md')
      process.exit(1)
    }
    console.log('⚠️  Supabase error:', tableCheck.status, JSON.stringify(tableCheck.data).substring(0, 200))
  } else {
    console.log('✅ Material table exists. Current row count:', tableCheck.data?.length ?? 0)
  }

  console.log('\n🔍 STEP 2: Fetch ECE files from Google Drive...')
  const url = `https://www.googleapis.com/drive/v3/files?q='${ECE_FOLDER_ID}'+in+parents+and+trashed=false&key=${GOOGLE_API_KEY}&fields=files(id,name,mimeType,webViewLink,modifiedTime)&pageSize=100`
  const driveRes = await fetch(url)
  const driveJson = await driveRes.json()

  if (!driveRes.ok) {
    console.log('❌ Drive API error:', driveJson.error?.message || JSON.stringify(driveJson))
    if (driveJson.error?.message?.includes('API key')) {
      console.log('   → Your Google API Key is invalid or Drive API is not enabled.')
      console.log('   → Go to: https://console.cloud.google.com/apis/library/drive.googleapis.com')
      console.log('   → Enable the Google Drive API for your project.')
    }
    if (driveJson.error?.message?.includes('forbidden') || driveJson.error?.code === 403) {
      console.log('   → The folder may not be public.')
      console.log('   → Open the Drive folder → Share → Change to "Anyone with the link"')
    }
    process.exit(1)
  }

  const files = driveJson.files || []
  console.log(`✅ Found ${files.length} files in ECE Drive folder:`)
  files.forEach((f, i) => {
    const subject = inferSubject(f.name, ECE_SUBJECTS)
    console.log(`   ${i+1}. ${f.name} → [${subject}]`)
  })

  if (files.length === 0) {
    console.log('   → The folder is empty or no files are visible.')
    process.exit(0)
  }

  console.log('\n🔍 STEP 3: Syncing files into Supabase Material table...')
  let synced = 0
  for (const file of files) {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'pdf'
    const subject = inferSubject(file.name, ECE_SUBJECTS)
    const row = {
      department: 'ECE',
      subject,
      file_name: file.name,
      file_url: file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`,
      file_type: ext,
      source: 'drive',
      drive_file_id: file.id,
      university: 'SVCE'
    }

    // Upsert: insert or update based on drive_file_id
    const res = await supabaseReq(
      '/Material?on_conflict=drive_file_id',
      'POST',
      row
    )
    if (res.ok || res.status === 201 || res.status === 200) {
      console.log(`   ✅ Synced: ${file.name}`)
      synced++
    } else {
      console.log(`   ⚠️  Failed: ${file.name} →`, JSON.stringify(res.data).substring(0, 100))
    }
  }

  console.log(`\n🎉 Done! Synced ${synced}/${files.length} ECE files into Supabase.`)
  console.log('   → Open http://localhost:3000/materials to see them.')
}

main().catch(err => {
  console.error('Fatal error:', err.message)
  process.exit(1)
})
