import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import Anthropic from '@anthropic-ai/sdk'

// Import mock alumni for demo mode (when Supabase isn't configured)
import { mockAlumni } from '@/lib/mockAlumni'

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  try {
    const body = await req.json()
    const { studentProfile } = body

    if (!studentProfile) {
      return NextResponse.json({ error: 'Student profile required' }, { status: 400 })
    }

    // Build a rich text representation of the student profile for embedding
    const studentText = `
      Student: ${studentProfile.name}
      Major: ${studentProfile.major}
      Career Goals: ${studentProfile.career_goals}
      Industries of Interest: ${studentProfile.industries_of_interest?.join(', ')}
      Skills: ${studentProfile.skills?.join(', ')}
      Location Preference: ${studentProfile.location_preference}
      About: ${studentProfile.bio}
    `.trim()

    // Generate embedding for student profile
    const embeddingResponse = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: studentText,
    })

    const studentEmbedding = embeddingResponse.data[0].embedding

    let matchedAlumni: any[] = []

    // Try Supabase vector search first, fall back to mock data with cosine similarity
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const isSupabaseConfigured = supabaseUrl &&
      supabaseUrl !== 'your_supabase_project_url' &&
      supabaseUrl !== 'placeholder' &&
      supabaseUrl.startsWith('https://')

    if (isSupabaseConfigured) {
      const { supabaseAdmin } = await import('@/lib/supabase')
      const admin = supabaseAdmin()
      const { data, error } = await admin.rpc('match_alumni', {
        query_embedding: studentEmbedding,
        match_threshold: 0.5,
        match_count: 6,
      })
      if (!error && data) {
        matchedAlumni = data
      }
    }

    // Demo mode: use mock alumni with cosine similarity
    if (matchedAlumni.length === 0) {
      const alumniEmbeddings = await Promise.all(
        mockAlumni.slice(0, 10).map(async (alumni) => {
          const alumniText = `
            Alumni: ${alumni.name}
            Degree: ${alumni.degree}
            Industry: ${alumni.industry}
            Company: ${alumni.company}
            Role: ${alumni.role}
            Skills: ${alumni.skills.join(', ')}
            Bio: ${alumni.bio}
          `.trim()
          const resp = await openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: alumniText,
          })
          return { alumni, embedding: resp.data[0].embedding }
        })
      )

      // Compute cosine similarity
      const scored = alumniEmbeddings.map(({ alumni, embedding }) => ({
        ...alumni,
        id: Math.random().toString(36).slice(2),
        similarity: cosineSimilarity(studentEmbedding, embedding),
      }))

      matchedAlumni = scored
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, 6)
    }

    // Use Claude to generate personalized match explanations
    const explanations = await Promise.all(
      matchedAlumni.slice(0, 6).map(async (alumni) => {
        const message = await anthropic.messages.create({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 200,
          messages: [
            {
              role: 'user',
              content: `You are a career advisor for University of Miami students.

Student Profile:
- Name: ${studentProfile.name}
- Major: ${studentProfile.major}
- Career Goals: ${studentProfile.career_goals}
- Industries: ${studentProfile.industries_of_interest?.join(', ')}
- Skills: ${studentProfile.skills?.join(', ')}

Alumni Profile:
- Name: ${alumni.name}
- Role: ${alumni.role} at ${alumni.company}
- Industry: ${alumni.industry}
- Background: ${alumni.bio}

Write a 2-3 sentence personalized explanation of WHY this alumni is a great match for this specific student. Be specific and mention concrete overlaps. Be warm but professional. Start with "This is a strong match because..."`,
            },
          ],
        })

        const explanation =
          message.content[0].type === 'text' ? message.content[0].text : ''

        return {
          ...alumni,
          match_explanation: explanation,
        }
      })
    )

    return NextResponse.json({ matches: explanations })
  } catch (error: any) {
    console.error('Match error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate matches' },
      { status: 500 }
    )
  }
}

function cosineSimilarity(a: number[], b: number[]): number {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0)
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0))
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0))
  return dotProduct / (magnitudeA * magnitudeB)
}
