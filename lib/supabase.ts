import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Entry = {
  id: string
  created_at: string
  situation: string
  automatic_thought: string
  thought_belief_rating: number
  emotion: string
  emotion_intensity: number
  reaction_behavior: string
  cognitive_distortion: string
  evidence_for: string
  evidence_against: string
  new_conclusion: string
  new_thought_belief_rating: number
  old_thought_belief_rating_revisit: number
  new_emotion: string
  new_emotion_intensity: number
  old_emotion_intensity_revisit: number
  intention_action: string
}
