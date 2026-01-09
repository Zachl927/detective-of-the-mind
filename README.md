# Detective of the Mind - CBT Journal & Analysis App

A mobile-first web application for structured Cognitive Behavioral Therapy (CBT) journaling with AI-powered analysis using Google Gemini.

## Features

- **Structured CBT Worksheet**: 10-step guided form covering all aspects of CBT thought analysis
- **Entry History**: View and review past journal entries
- **AI Analysis**: Get therapeutic insights powered by Google Gemini
- **Mobile-First Design**: Optimized for mobile devices with large touch targets
- **Calming UI**: Soothing slate/blue/teal color palette

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Database**: Supabase (PostgreSQL)
- **AI**: Vercel AI SDK with Google Generative AI
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ installed
- A Supabase account and project
- A Google Gemini API key

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor in your Supabase dashboard
3. Copy the contents of `supabase-schema.sql` and run it in the SQL Editor
4. This will create the `entries` table with all necessary columns and indexes

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

**Where to find these:**

- **Supabase URL & Anon Key**: In your Supabase project dashboard, go to Settings > API
- **Gemini API Key**: Get one from [Google AI Studio](https://makersuite.google.com/app/apikey)

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Creating an Entry

1. Click "New Entry" on the home page
2. Fill out all 10 steps of the CBT worksheet:
   - **The Situation**: Describe what happened
   - **Automatic Thought**: What went through your mind + belief rating
   - **Emotion**: What you felt + intensity rating
   - **Your Reaction**: How you responded
   - **Cognitive Distortion**: Select the thinking pattern
   - **Evidence For**: Facts supporting your thought
   - **Evidence Against**: Facts contradicting your thought
   - **New Conclusion**: A balanced perspective + updated ratings
   - **Updated Emotion**: Your new emotional state + updated ratings
   - **Moving Forward**: Your action plan
3. Click "Save Entry"

### Viewing History

1. Click "View History" on the home page
2. Browse your past entries
3. Click any entry card to view full details

### AI Analysis

1. Open any entry from your history
2. Scroll to the "AI Therapeutic Analysis" section
3. Click "Analyze with AI"
4. Receive compassionate, actionable insights from the AI therapist

## Project Structure

```
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # AI analysis endpoint
│   ├── entry/
│   │   ├── [id]/
│   │   │   └── page.tsx          # Entry detail view
│   │   └── page.tsx              # New entry form
│   ├── history/
│   │   └── page.tsx              # Entry history list
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/
│   └── ui/                       # Shadcn/UI components
├── lib/
│   ├── constants.ts              # Cognitive distortions list
│   ├── supabase.ts               # Supabase client & types
│   └── utils.ts                  # Utility functions
├── supabase-schema.sql           # Database schema
└── package.json
```

## Database Schema

The `entries` table includes:

- `id`: UUID (primary key)
- `created_at`: Timestamp
- `situation`: Text
- `automatic_thought`: Text
- `thought_belief_rating`: Integer (0-100)
- `emotion`: Text
- `emotion_intensity`: Integer (0-100)
- `reaction_behavior`: Text
- `cognitive_distortion`: Text
- `evidence_for`: Text
- `evidence_against`: Text
- `new_conclusion`: Text
- `new_thought_belief_rating`: Integer (0-100)
- `old_thought_belief_rating_revisit`: Integer (0-100)
- `new_emotion`: Text
- `new_emotion_intensity`: Integer (0-100)
- `old_emotion_intensity_revisit`: Integer (0-100)
- `intention_action`: Text

## Cognitive Distortions

The app includes these common cognitive distortions:

1. All-or-Nothing Thinking
2. Overgeneralization
3. Mental Filter
4. Disqualifying the Positive
5. Jumping to Conclusions
6. Magnification (Catastrophizing)
7. Emotional Reasoning
8. Should Statements
9. Labeling and Mislabeling
10. Personalization

## Security Note

The current implementation uses a permissive RLS policy for simplicity. For production use:

1. Implement proper authentication (Supabase Auth)
2. Add user-specific RLS policies
3. Secure your API keys
4. Add rate limiting for the AI endpoint

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your Vercel dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `GEMINI_API_KEY`

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.
