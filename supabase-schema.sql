-- Create the entries table for CBT journal entries
CREATE TABLE IF NOT EXISTS entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  situation TEXT NOT NULL,
  automatic_thought TEXT NOT NULL,
  thought_belief_rating INTEGER NOT NULL CHECK (thought_belief_rating >= 0 AND thought_belief_rating <= 100),
  emotion TEXT NOT NULL,
  emotion_intensity INTEGER NOT NULL CHECK (emotion_intensity >= 0 AND emotion_intensity <= 100),
  reaction_behavior TEXT NOT NULL,
  cognitive_distortion TEXT NOT NULL,
  evidence_for TEXT NOT NULL,
  evidence_against TEXT NOT NULL,
  new_conclusion TEXT NOT NULL,
  new_thought_belief_rating INTEGER NOT NULL CHECK (new_thought_belief_rating >= 0 AND new_thought_belief_rating <= 100),
  old_thought_belief_rating_revisit INTEGER NOT NULL CHECK (old_thought_belief_rating_revisit >= 0 AND old_thought_belief_rating_revisit <= 100),
  new_emotion TEXT NOT NULL,
  new_emotion_intensity INTEGER NOT NULL CHECK (new_emotion_intensity >= 0 AND new_emotion_intensity <= 100),
  old_emotion_intensity_revisit INTEGER NOT NULL CHECK (old_emotion_intensity_revisit >= 0 AND old_emotion_intensity_revisit <= 100),
  intention_action TEXT NOT NULL
);

-- Create an index on created_at for faster sorting
CREATE INDEX IF NOT EXISTS entries_created_at_idx ON entries(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE entries ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations for now
-- Note: In production, you should implement proper authentication and user-specific policies
CREATE POLICY "Enable all access for all users" ON entries
  FOR ALL
  USING (true)
  WITH CHECK (true);
