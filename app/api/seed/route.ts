import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { mockAlumni } from '@/lib/mockAlumni'



export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  try {
    const { supabaseAdmin } = await import('@/lib/supabase')
    const admin = supabaseAdmin()

    const results = []

    for (const alumni of mockAlumni) {
      const alumniText = `
        Alumni: ${alumni.name}
        Degree: ${alumni.degree}
        Industry: ${alumni.industry}
        Company: ${alumni.company}
        Role: ${alumni.role}
        Skills: ${alumni.skills.join(', ')}
        Bio: ${alumni.bio}
        Career Advice: ${alumni.career_advice}
      `.trim()

      const embeddingResponse = await openai.embeddings.create({
        model: 'text-embedding-3-small',
        input: alumniText,
      })

      const embedding = embeddingResponse.data[0].embedding

      const { data, error } = await admin
        .from('alumni')
        .insert({ ...alumni, embedding })
        .select()

      if (error) {
        results.push({ name: alumni.name, error: error.message })
      } else {
        results.push({ name: alumni.name, success: true })
      }
    }

    return NextResponse.json({ results })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
