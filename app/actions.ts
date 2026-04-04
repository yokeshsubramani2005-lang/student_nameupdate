'use server'

import { supabase } from '@/utils/supabase'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { inferSubjectFromFilename, getSubjects } from '@/lib/university-config'
import fs from 'fs'
import path from 'path'

// Server Action to Upload Assets
export async function uploadAsset(formData: FormData) {
  const file = formData.get('file') as File
  if (!file) throw new Error('No file provided')

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const uploadDir = path.join(process.cwd(), 'public', 'uploads')
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
  }

  const filePath = path.join(uploadDir, file.name)
  fs.writeFileSync(filePath, buffer)

  // We need a dummy user for the relation since we don't have auth yet
  let { data: user } = await supabase.from('User').select('*').limit(1).single()
  
  if (!user) {
    const { data: newUser } = await supabase.from('User').insert({ name: "Test User" }).select().single()
    user = newUser
  }

  const { data: asset } = await supabase.from('Asset').insert({
    name: file.name,
    sizeBytes: file.size,
    type: file.type || 'unknown',
    url: `/uploads/${file.name}`,
    userId: user.id
  }).select().single()

  return { success: true, fileName: asset!.name }
}

export async function initiateSquad() {
  const name = 'New Tactical Unit ' + Math.floor(Math.random() * 1000)
  await supabase.from('Squad').insert({
    name,
    mission: 'Special Intel Operation',
  })
  return { success: true }
}

export async function updateStats(semester: string, cgpa: string) {
  let { data: user } = await supabase.from('User').select('*').limit(1).single()
  if (!user) {
    const { data: newUser } = await supabase.from('User').insert({ name: "Test User" }).select().single()
    user = newUser
  }
  await supabase.from('User').update({ semester, cgpa }).eq('id', user.id)
  return { success: true }
}

export async function getAssets() {
  const { data } = await supabase.from('Asset').select('*').order('createdAt', { ascending: false })
  return data || []
}

export async function getSquads() {
  const { data } = await supabase.from('Squad').select('*').order('createdAt', { ascending: false })
  return data || []
}

export async function getSquad(id: string) {
  const { data } = await supabase.from('Squad').select('*').eq('id', id).single()
  return data
}

export async function updateSquadName(id: string, newName: string) {
  await supabase.from('Squad').update({ name: newName }).eq('id', id)
  return { success: true }
}

export async function generateSprint(topic: string) {
  const { data: sprint, error: sprintError } = await supabase.from('Sprint').insert({
    topic
  }).select().single()
  
  if (!sprint) {
    console.error("Sprint insert failed:", sprintError?.message)
    // Return a mock sprint so the UI doesn't crash
    return {
      id: 'local-' + Date.now(),
      topic,
      createdAt: new Date().toISOString(),
      days: [
        { day: 1, title: "Concept Breakdown: " + topic, completed: false, content: "Short recap covering the theoretical foundations.", type: "video" },
        { day: 2, title: "Step-by-Step Problems", completed: false, content: "3 scaffolded questions starting easy and increasing in difficulty.", type: "problem_set" },
        { day: 3, title: "Execution Mini-Test", completed: false, content: "A timed 10-minute sprint to verify complete mastery over " + topic + ".", type: "mini_test" }
      ]
    }
  }
  
  const daysData = [
    { sprintId: sprint.id, dayNumber: 1, topic: "Concept Breakdown: " + topic, status: "pending", description: "Short 5-min recap video covering the theoretical foundations.", icon: "video" },
    { sprintId: sprint.id, dayNumber: 2, topic: "Step-by-Step Problems", status: "locked", description: "3 scaffolded questions starting easy and increasing in difficulty.", icon: "problem_set" },
    { sprintId: sprint.id, dayNumber: 3, topic: "Execution Mini-Test", status: "locked", description: "A timed 10-minute sprint to verify complete mastery over " + topic + ".", icon: "mini_test" }
  ]
  
  const { data: days } = await supabase.from('SprintDay').insert(daysData).select()
  
  return {
    id: sprint.id,
    topic: sprint.topic,
    createdAt: sprint.createdAt,
    days: (days || []).map((d: any) => ({
      day: d.dayNumber,
      title: d.topic,
      completed: d.status === 'completed',
      content: d.description,
      type: d.icon
    }))
  }
}

export async function getSprints() {
  const { data: sprints } = await supabase.from('Sprint').select(`
    *,
    SprintDay (*)
  `).order('createdAt', { ascending: false })
  
  return (sprints || []).map((s: any) => ({
    id: s.id,
    topic: s.topic,
    createdAt: s.createdAt,
    days: (s.SprintDay || []).map((d: any) => ({
      day: d.dayNumber,
      title: d.topic,
      completed: d.status === 'completed',
      content: d.description
    }))
  }))
}

export async function getSprint(id: string) {
  const { data: s } = await supabase.from('Sprint').select(`
    *,
    SprintDay (*)
  `).eq('id', id).single()
  
  if (!s) return null;
  return {
    id: s.id,
    topic: s.topic,
    createdAt: s.createdAt,
    days: (s.SprintDay || []).map((d: any) => ({
      day: d.dayNumber,
      title: d.topic,
      completed: d.status === 'completed',
      content: d.description
    }))
  }
}

export async function advanceSprintDay(id: string, day: number) {
  const { data: sprintDay } = await supabase.from('SprintDay').select('*').eq('sprintId', id).eq('dayNumber', day).limit(1).single()
  
  if (sprintDay) {
    await supabase.from('SprintDay').update({ status: 'completed' }).eq('id', sprintDay.id)
  }
  return { success: true }
}

// ─── Stress Management Actions ─────────────────────────────────────────────

export async function saveStressAssessment(data: {
  mood: number;
  stress_level: number;
  workload: number;
  sleep_quality: number;
}) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();

    const prompt = `You are a student well-being AI for Hero Core Academy.
    Analyze the following stress assessment data (all scales 1-10):
    - Mood: ${data.mood}
    - Stress Level: ${data.stress_level}
    - Workload: ${data.workload}
    - Sleep Quality: ${data.sleep_quality}

    Provide:
    1. Overall Classification: Low | Moderate | High (Exactly one word)
    2. AI Suggestion: A single actionable advice (e.g., take a break, breathing exercises, walk outside, etc.) under 15 words.

    Format: [CLASS] <Classification> [SUGGESTION] <Suggestion>`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    const classification = text.match(/\[CLASS\]\s*(Low|Moderate|High)/i)?.[1] || "Moderate";
    const aiSuggestion = text.match(/\[SUGGESTION\]\s*(.*)/i)?.[1] || "Take a deep breath.";

    const { error } = await supabase.from('StressAssessment').insert({
      user_id: user.id,
      mood: data.mood,
      stress_level: data.stress_level,
      workload: data.workload,
      sleep_quality: data.sleep_quality,
      classification,
      ai_suggestion: aiSuggestion
    });

    if (error) throw error;
    return { success: true, classification, aiSuggestion };
  } catch (err: any) {
    console.error("Stress save error:", err);
    return { error: err.message };
  }
}

export async function getStressHistory() {
  const user = await getUserProfile();
  const { data } = await supabase
    .from('StressAssessment')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  return data || [];
}

export async function askSupportAI(question: string) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();

    const systemPrompt = `You are Hero Core Support, a friendly, empathetic, and motivational AI companion for a student named ${user.name}.
    Your goal is to provide emotional support, study motivation, and stress management advice.
    Remain supportive, positive, and helpful at all times. Use a warm and encouraging tone.
    User Query: ${question}`;

    const result = await model.generateContent(systemPrompt);
    return result.response.text();
  } catch (err: any) {
    return `Connection error: ${err.message}`;
  }
}

export async function askKnowledgeAI(question: string) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const dept = user.department || 'CSE';

    // 1. Keyword search (RAG Component)
    // Extract long words for matching (>= 4 chars)
    const keywords = question.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(' ').filter(w => w.length >= 4);
    
    let contextMaterialsText = "No specific match found in mission files.";
    
    if (keywords.length > 0) {
      // Build search query for common subjects or filenames
      let query = supabase.from('Material').select(`
        *,
        MaterialAnalysis(*)
      `).eq('department', dept);

      // Simple keyword match (at least one keyword in file extension, filename or subject)
      const keywordFilter = keywords.map(kw => `file_name.ilike.%${kw}%,subject.ilike.%${kw}%`).join(',');
      query = query.or(keywordFilter).limit(3);

      const { data: materials } = await query;
      
      if (materials && materials.length > 0) {
        contextMaterialsText = materials.map(m => {
          const analysis = m.MaterialAnalysis?.[0] || {};
          return `MATERIAL: ${m.file_name} [Subject: ${m.subject}]
SUMMARY: ${analysis.summary_short || 'N/A'}
CONCEPTS: ${analysis.key_concepts || 'N/A'}`;
        }).join('\n\n');
      }
    }

    const systemPrompt = `You are Hero Core Intel, an elite academic AI for a student named ${user.name}.
    Your goal is to provide highly accurate and concise study support by analyzing the student's department materials.
    Context from Drive Materials for ${dept}:
    ${contextMaterialsText}
    
    Student Portfolio:
    - CGPA: ${user.cgpa || '8.9'}
    - XP: ${user.xp || 0}
    - Persona: Tactical, focused, supportive.

    Instruction: Answer the user's query by incorporating the provided context if relevant. 
    If the context is irrelevant, provide a general accurate answer based on the ${dept} curriculum.
    User Query: ${question}`;

    const result = await model.generateContent(systemPrompt);
    return result.response.text();
  } catch (err: any) {
    console.error("Gemini Intel Error:", err);
    return `Neural Link unstable: ${err.message}`;
  }
}

export async function askSquadAI(question: string) {
  try {
    const user = await getUserProfile();
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    
    if (!apiKey) {
      return "Gemini API key missing. Please verify .env";
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const systemPrompt = `You are Hero Core AI, a tactical AI study navigator for a student named ${user.name}.
    Context about the student:
    - Department: ${user.department || 'Engineering'}
    - CGPA: ${user.cgpa || 'Unknown'}
    - Rank: ${user.rank || 'Unranked'}
    - Semester: ${user.semester || 'Unknown'}
    - Current Focus XP: ${user.xp || 0} / 10000

    Provide helpful, highly accurate, and concise educational support tailored to their department.
    Maintain a futuristic, tactical tone (like an AI companion from an elite university).
    User Query: ${question}`;

    const result = await model.generateContent(systemPrompt);

    return result.response.text();
  } catch (err: any) {
    console.error("Gemini Error:", err);
    if (err.message?.includes('429') || err.message?.includes('quota')) {
      return "⚠️ Neural Net quota reached. The Gemini free tier has hit its rate limit. Please wait 60 seconds and try again, or upgrade your Gemini API plan at https://ai.dev/rate-limit.";
    }
    return `Neural Net Error: ${err.message || 'Unknown'}`;
  }
}

export async function getUserProfile() {
  let { data: user } = await supabase.from('User').select('*').limit(1).maybeSingle()
  
  if (!user) {
    // Generate an ID since we aren't using Prisma which usually injects cuids.
    const newId = crypto.randomUUID()
    
    const { data: newUser, error: insertError } = await supabase.from('User').insert({ 
      id: newId,
      name: "New Cadet",
      rank: "Gold IV",
      semester: "7TH",
      cgpa: "8.9",
      xp: 980,
      updatedAt: new Date().toISOString()
    }).select().maybeSingle()
    
    if (newUser) {
      user = newUser
    } else {
      console.warn("Supabase unavailable, using local fallback:", insertError?.message)
      return { id: "mock-user-id", name: "Hero Cadet", xp: 980, rank: "Gold IV", semester: "7TH", cgpa: "8.9", department: "Engineering" }
    }
  }
  return user;
}

// ─── AI helpers ──────────────────────────────────────────────────────────────

function buildGeminiModel() {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) throw new Error('GEMINI_API_KEY missing');
  const genAI = new GoogleGenerativeAI(apiKey);
  // Use flash-lite for generous free-tier quota
  return genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
}

function buildUserContext(user: any) {
  return `Student Profile:
  - Name: ${user.name || 'Cadet'}
  - University: ${user.university || 'SVCE'} (Sri Venkateswara College of Engineering)
  - Department: ${user.department || 'CSE'}
  - Semester: ${user.semester || '7TH'}
  - CGPA: ${user.cgpa || '8.9'}
  - Rank: ${user.rank || 'Gold IV'}
  - XP: ${user.xp || 0}`;
}

// ─── Company Analysis (Placement Page) ───────────────────────────────────────

export async function analyzeCompany(companyName: string, role: string) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const prompt = `You are a career intelligence AI for Hero Core Academy.
${buildUserContext(user)}

Task: Analyze the student's fit for this opportunity:
Company: ${companyName}
Role: ${role}

Provide:
1. Compatibility score (0-100) with a one-line reason
2. Key skill gaps this student must close (based on their department & semester)
3. Three concrete preparation action items specific to this role
4. One insider insight about this company's hiring process

Keep it sharp, tactical, and under 200 words. Use a confident AI narrator tone.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    return `Analysis Error: ${err.message}`;
  }
}

// ─── GRE / GATE Strategy (Higher Study Page) ─────────────────────────────────

export async function getGREFeedback(targetScore: number, examType: string) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const prompt = `You are a graduate exam strategy AI for Hero Core Academy.
${buildUserContext(user)}

The student is preparing for: ${examType}
Target score: ${targetScore}

Generate a personalized tactical breakdown:
1. Estimated weeks of prep required based on their CGPA and semester
2. Their department-specific strengths on this exam (${user.department || 'Engineering'} students often excel at...)
3. Top 3 weakness areas to attack first
4. A daily time-boxing strategy (hours/day)
5. One high-yield resource per weak area

Cap at 250 words. Tactical, direct tone.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    return `GRE Analysis Error: ${err.message}`;
  }
}

// ─── SOP Document Analysis (Higher Study Page) ───────────────────────────────

export async function analyzeSOPDocument(fileName: string, targetUniversities: string[]) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const prompt = `You are an SOP review AI for Hero Core Academy.
${buildUserContext(user)}

The student uploaded their Statement of Purpose: "${fileName}"
Target institutions: ${targetUniversities.join(', ')}

Since we cannot read the PDF directly, analyze what a ${user.department || 'Engineering'} student in their ${user.semester || '7TH'} semester with a ${user.cgpa || '8.9'} CGPA should include in their SOP for these schools.

Provide:
1. Critical narrative elements that must appear (research story, motivation, future goals)
2. Department-specific keywords admissions committees at these schools value
3. Common pitfalls for ${user.department || 'Engineering'} students to avoid
4. Three specific sentences/hooks that make SOPs stand out for these specific schools
5. Estimated SOP strength score (0-100) for a student with this profile

Max 250 words. Be specific, not generic.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    return `SOP Analysis Error: ${err.message}`;
  }
}

// ─── Study Schedule Generation (Schedule Page) ───────────────────────────────

export async function generateStudyPlan(subject: string, examDateStr: string) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const prompt = `You are a tactical academic planning AI for Hero Core Academy.
${buildUserContext(user)}

Subject: ${subject}
Exam Date: ${examDateStr}

Generate a day-by-day study deployment plan for the next 7 days leading up to this exam.
Format as exactly 7 entries, each with:
- Day (Mon/Tue/etc.)
- Phase name (Phase 1: Concept Sweep, etc.)
- 2 specific tasks relevant to ${subject} and a ${user.department || 'Engineering'} student

Keep it extremely tactical and structured. No fluff.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    return `Schedule Error: ${err.message}`;
  }
}

// ─── Sprint Day AI Hint (Sprint Page) ────────────────────────────────────────

export async function getSprintDayHint(topic: string, dayNumber: number) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const prompt = `You are a microlearning AI coach for Hero Core Academy.
${buildUserContext(user)}

The student is working on Day ${dayNumber} of a sprint on: "${topic}"

Day 1 = Concept understanding, Day 2 = Problem solving, Day 3 = Mini test/validation

Give a single, extremely focused tactical hint for Day ${dayNumber} of this sprint.
- If Day 1: explain the core concept of "${topic}" in 3-4 sentences using an analogy relevant to a ${user.department || 'Engineering'} student.
- If Day 2: give 2 specific problem-solving strategies for "${topic}" exam questions.
- If Day 3: give 3 trap questions or common mistakes in "${topic}" to watch for in the mini-test.

Max 120 words. Direct and actionable.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    return `Hint Error: ${err.message}`;
  }
}

// ─── AI Squad Mission Generator (Communities Page) ───────────────────────────

export async function generateSquadMission(squadName: string) {
  try {
    const user = await getUserProfile();
    const model = buildGeminiModel();
    const prompt = `You are a squad coordination AI for Hero Core Academy.
${buildUserContext(user)}

Generate a tactical group study mission briefing for squad: "${squadName}"

Include:
1. Mission Codename (2-3 words, dramatic)
2. Primary Objective (what this squad should master together — relevant to ${user.department || 'Engineering'})
3. This week's shared task (1 specific action item)
4. Intel drop prompt (a question the squad should debate/answer together)

Max 100 words. Use a tactical, elite-unit tone.`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    return `Mission Error: ${err.message}`;
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// SVCE UNIVERSITY MODULE
// ═══════════════════════════════════════════════════════════════════════════

// ─── Update user department ───────────────────────────────────────────────

export async function updateUserDepartment(department: string) {
  const { data: user } = await supabase.from('User').select('id').limit(1).maybeSingle()
  if (!user) return { success: false, error: 'No user found' }
  await supabase.from('User').update({ department, university: 'SVCE' }).eq('id', user.id)
  return { success: true }
}

// ─── Get Materials (with filters) ────────────────────────────────────────

export async function getMaterials(department?: string, subject?: string, search?: string) {
  let query = supabase.from('Material').select(`
    *,
    MaterialAnalysis(*)
  `).order('uploaded_at', { ascending: false })

  if (department) query = query.eq('department', department)
  if (subject && subject !== 'All') query = query.eq('subject', subject)

  const { data, error } = await query
  if (error) {
    console.error('getMaterials error:', error.message)
    return []
  }

  let results = data || []

  if (search) {
    const s = search.toLowerCase()
    results = results.filter((m: any) =>
      m.file_name.toLowerCase().includes(s) ||
      m.subject.toLowerCase().includes(s)
    )
  }

  return results
}

// ─── Sync Google Drive Folder ────────────────────────────────────────────
// Requires GOOGLE_API_KEY in .env with Drive API enabled

export async function syncDriveFolder(department: string) {
  const folderId = department === 'ECE'
    ? process.env.DRIVE_FOLDER_ECE
    : process.env.DRIVE_FOLDER_CSE

  const apiKey = process.env.GOOGLE_API_KEY

  if (!folderId) return { success: false, error: 'Drive folder ID not configured in .env' }
  if (!apiKey) return { success: false, error: 'GOOGLE_API_KEY not set in .env' }

  try {
    const url = `https://www.googleapis.com/drive/v3/files?q='${folderId}'+in+parents+and+trashed=false&key=${apiKey}&fields=files(id,name,mimeType,webViewLink,modifiedTime)&pageSize=100`
    const res = await fetch(url)
    const json = await res.json()

    if (!res.ok) {
      return { success: false, error: json.error?.message || 'Drive API error' }
    }

    const files: any[] = json.files || []
    const subjects = getSubjects('SVCE', department)

    let synced = 0
    for (const file of files) {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'pdf'
      const subject = inferSubjectFromFilename(file.name, subjects)

      // Upsert by drive_file_id to avoid duplicates
      const { error } = await supabase.from('Material').upsert({
        department,
        subject,
        file_name: file.name,
        file_url: file.webViewLink || `https://drive.google.com/file/d/${file.id}/view`,
        file_type: ext,
        source: 'drive',
        drive_file_id: file.id,
        university: 'SVCE',
      }, { onConflict: 'drive_file_id', ignoreDuplicates: false })

      if (!error) synced++
    }

    return { success: true, synced, total: files.length }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
}

// ─── Analyze Document with Gemini ────────────────────────────────────────

export async function analyzeDocument(materialId: string) {
  try {
    // Check cache first
    const { data: existing } = await supabase
      .from('MaterialAnalysis')
      .select('*')
      .eq('material_id', materialId)
      .maybeSingle()

    if (existing?.summary_short) return existing

    // Fetch material info
    const { data: material } = await supabase
      .from('Material')
      .select('*')
      .eq('id', materialId)
      .single()

    if (!material) return { error: 'Material not found' }

    const user = await getUserProfile()
    const model = buildGeminiModel()

    const prompt = `You are an academic AI assistant at ${user.university || 'SVCE'} (Sri Venkateswara College of Engineering).
Analyze the following document for ${material.department} students studying ${material.subject}.

Document: ${material.file_name}
Department: ${material.department}
Subject: ${material.subject}
Student Semester: ${user.semester || '7TH'}

Generate the following in this EXACT format:

[SUMMARY_SHORT]
A 2-sentence overview of what this document covers.

[SUMMARY_LONG]
A detailed 4-5 sentence breakdown of the key content, learning objectives, and relevance to ${material.subject} in the ${material.department} curriculum.

[KEY_CONCEPTS]
- Concept 1 (brief explanation)
- Concept 2 (brief explanation)
- Concept 3 (brief explanation)
- Concept 4 (brief explanation)
- Concept 5 (brief explanation)

[EXAM_QUESTIONS]
1. [Question relevant to ${material.subject}]
2. [Question relevant to ${material.subject}]
3. [Question relevant to ${material.subject}]

[DIFFICULTY]
Beginner | Intermediate | Advanced (pick one)`

    const result = await model.generateContent(prompt)
    const text = result.response.text()

    // Parse AI output by section tags
    const extract = (tag: string) => {
      const pattern = new RegExp(`\\[${tag}\\]([\\s\\S]*?)(?=\\[|$)`)
      return text.match(pattern)?.[1]?.trim() || ''
    }

    const analysis = {
      material_id: materialId,
      summary_short: extract('SUMMARY_SHORT'),
      summary_long: extract('SUMMARY_LONG'),
      key_concepts: extract('KEY_CONCEPTS'),
      exam_questions: extract('EXAM_QUESTIONS'),
      difficulty: extract('DIFFICULTY').split('\n')[0].trim() || 'Intermediate',
    }

    // Store in Supabase cache
    const { data: saved, error } = await supabase
      .from('MaterialAnalysis')
      .upsert(analysis, { onConflict: 'material_id' })
      .select()
      .single()

    return saved || analysis
  } catch (err: any) {
    console.error('analyzeDocument error:', err.message)
    if (err.message?.includes('429') || err.message?.includes('quota')) {
      return { error: '⚠️ AI quota reached. Please wait 60 seconds and try again.' }
    }
    return { error: err.message }
  }
}

// ─── Get cached document analysis ────────────────────────────────────────

export async function getDocumentAnalysis(materialId: string) {
  const { data } = await supabase
    .from('MaterialAnalysis')
    .select('*')
    .eq('material_id', materialId)
    .maybeSingle()
  return data
}

// ═══════════════════════════════════════════════════════════════════════════
// MOCK INTERVIEW MODULE
// ═══════════════════════════════════════════════════════════════════════════

export async function startMockInterview(role: string) {
  try {
    const user = await getUserProfile()
    const model = buildGeminiModel()

    const prompt = `You are an elite corporate technical recruiter conducting a mock interview.
The candidate is a ${user.department || 'Engineering'} student from ${user.university || 'SVCE'}.
They are applying for the role of: "${role}".

Generate exactly 4 interview questions tailored to their background and target role.
Include 1 Technical, 1 Aptitude, 1 HR, and 1 Behavioral question.

Format your response EXACTLY as a JSON array of objects, with no markdown code blocks, backticks, or extra text.
Data structure:
[
  { "category": "Technical", "question": "..." },
  { "category": "Aptitude", "question": "..." },
  { "category": "HR", "question": "..." },
  { "category": "Behavioral", "question": "..." }
]
`
    const result = await model.generateContent(prompt)
    const text = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim()
    
    let questionsData = []
    try {
      questionsData = JSON.parse(text)
    } catch (e) {
      console.error('Failed to parse Gemini JSON:', text)
      // Fallback
      questionsData = [
        { category: "Technical", question: "Explain a difficult technical problem you solved recently." },
        { category: "Aptitude", question: "How do you approach a problem when you don't know the answer immediately?" },
        { category: "HR", "question": "Why do you want this specific role?" },
        { category: "Behavioral", "question": "Tell me about a time you had a conflict with a teammate." }
      ]
    }

    const { data: interview, error } = await supabase
      .from('MockInterview')
      .insert({
        user_id: user.id,
        role: role,
        status: 'active',
        questions_data: questionsData
      })
      .select()
      .single()

    if (error) throw error
    return { success: true, interview }
    
  } catch (err: any) {
    console.error('startMockInterview error:', err)
    return { error: err.message }
  }
}

export async function analyzeMockInterview(interviewId: string, finalQuestionsData: any[]) {
  try {
    const model = buildGeminiModel()
    
    // Save answers immediately
    await supabase
      .from('MockInterview')
      .update({ questions_data: finalQuestionsData, status: 'completed' })
      .eq('id', interviewId)

    const interviewString = finalQuestionsData.map((q: any, i: number) => `
Q${i+1} [${q.category}]: ${q.question}
Candidate Answer: ${q.answer || '(No answer provided)'}
`).join('\n')

    const prompt = `You are a strict but constructive technical interviewer reviewing a candidate's mock interview.
Review the following questions and answers:
${interviewString}

Provide a detailed evaluation formatting EXACTLY as follows:

[SCORE]
(A single integer from 0 to 100 representing their overall performance)

[COMMUNICATION]
(1-2 sentences reviewing their structure, clarity, and confidence from text)

[TECHNICAL]
(1-2 sentences reviewing the accuracy and depth of their technical/aptitude answers)

[IMPROVEMENTS]
(2-3 actionable bullet points on what they should improve for next time)
`

    const result = await model.generateContent(prompt)
    const text = result.response.text()

    const extract = (tag: string) => {
      const pattern = new RegExp(`\\[${tag}\\]([\\s\\S]*?)(?=\\[|$)`)
      return text.match(pattern)?.[1]?.trim() || ''
    }

    const scoreStr = extract('SCORE').match(/\d+/)?.[0] || '0'

    const scoreVal = parseInt(scoreStr, 10);
    const updates = {
      final_score: scoreVal,
      feedback_comm: extract('COMMUNICATION'),
      feedback_tech: extract('TECHNICAL'),
      feedback_improvements: extract('IMPROVEMENTS'),
    }

    const { data: interviewData, error: interviewError } = await supabase
      .from('MockInterview')
      .update(updates)
      .eq('id', interviewId)
      .select()
      .single()

    if (interviewError) throw interviewError

    // GAMIFICATION: Update user XP based on final score
    const user = await getUserProfile();
    if (user && user.id) {
      const earnedXp = scoreVal * 5; // e.g. 100 score = 500 XP
      const newXp = (user.xp || 0) + earnedXp;
      
      let newRank = user.rank || "New Recruit";
      if (newXp >= 5000) newRank = "Legendary";
      else if (newXp >= 2500) newRank = "Elite Status";
      else if (newXp >= 1000) newRank = "Gold IV";
      
      await supabase.from('User').update({ xp: newXp, rank: newRank }).eq('id', user.id);
    }

    return { success: true, interview: interviewData }
    
  } catch (err: any) {
    console.error('analyzeMockInterview error:', err)
    return { error: err.message }
  }
}

export async function getInterviewHistory() {
  const user = await getUserProfile()
  if (!user?.id) return []

  const { data } = await supabase
    .from('MockInterview')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return data || []
}
