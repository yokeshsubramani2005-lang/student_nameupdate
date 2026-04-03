'use server'

import { supabase } from '@/utils/supabase'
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
  const { data: sprint } = await supabase.from('Sprint').insert({
    topic
  }).select().single()
  
  const daysData = [
    { sprintId: sprint.id, dayNumber: 1, topic: "Concept Breakdown: " + topic, status: "pending", description: "Short 5-min recap video covering the theoretical foundations.", icon: "video" },
    { sprintId: sprint.id, dayNumber: 2, topic: "Step-by-Step Problems", status: "locked", description: "3 scaffolded questions starting easy and increasing in difficulty.", icon: "problem_set" },
    { sprintId: sprint.id, dayNumber: 3, topic: "Execution Mini-Test", status: "locked", description: "A timed 10-minute sprint to verify complete mastery over " + topic + ".", icon: "mini_test" }
  ]
  
  const { data: days } = await supabase.from('SprintDay').insert(daysData).select()
  
  // Map back to the legacy format we were using in UI
  return {
    id: sprint.id,
    topic: sprint.topic,
    createdAt: sprint.createdAt,
    days: (days || []).map((d: any) => ({
      day: d.dayNumber,
      title: d.topic,
      completed: d.status === 'completed',
      content: d.description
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

export async function askSquadAI(question: string) {
  await new Promise(resolve => setTimeout(resolve, 800));
  const q = question.toLowerCase();
  
  if (q.includes("limit") || q.includes("calculus") || q.includes("math")) {
    return "In Calculus Limits, a common pitfall is undefined forms (0/0). Always check if you can apply L'Hôpital's rule by differentiating the numerator and denominator before evaluating. Want to see a practice problem?";
  } 
  if (q.includes("polymorphism") || q.includes("virtual")) {
    return "Based on your uploaded 'Run time polymorphism.pdf', runtime polymorphism in C++ is achieved using virtual functions. It allows a method call to execute the derived class's implementation when called through a base class pointer.";
  }
  if (q.includes("template") || q.includes("cpp") || q.includes("c++")) {
    return "Templates allow you to write generic and type-safe code. Instead of repeating logic for different types, you define a template class or function. I see you've uploaded 'Day_15_Templates.pdf', try reviewing page 3 for syntax examples!";
  }
  
  return `I've cross-referenced "${question}" against your Squad's encrypted intel. While I don't see exact notes on this, as a general principle: break the problem down into smaller sub-components and verify your edge cases. How else can I assist?`;
}

export async function getUserProfile() {
  let { data: user } = await supabase.from('User').select('*').limit(1).single()
  if (!user) {
    const { data: newUser } = await supabase.from('User').insert({ name: "New Cadet" }).select().single()
    user = newUser
  }
  return user;
}
