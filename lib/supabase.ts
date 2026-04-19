import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client with service role (for API routes only)
export const supabaseAdmin = () => {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
}

export type Alumni = {
  id: string
  name: string
  graduation_year: number
  degree: string
  industry: string
  company: string
  role: string
  location: string
  bio: string
  linkedin_url: string
  skills: string[]
  career_advice: string
  similarity?: number
}

export type Student = {
  id: string
  user_id: string
  name: string
  major: string
  graduation_year: number
  career_goals: string
  industries_of_interest: string[]
  skills: string[]
  location_preference: string
  bio: string
}
