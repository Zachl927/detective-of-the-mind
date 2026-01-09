# Quick Start Guide

Get up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Open the SQL Editor in your Supabase dashboard
3. Copy and paste the entire contents of `supabase-schema.sql`
4. Click "Run" to create the database table

## Step 3: Get Your API Keys

### Supabase Keys
- In your Supabase dashboard, go to **Settings** → **API**
- Copy the **Project URL** and **anon/public key**

### Gemini API Key
- Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
- Click "Create API Key"
- Copy the key

## Step 4: Create Environment File

Create a file named `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
GEMINI_API_KEY=your-gemini-api-key-here
```

Replace the placeholder values with your actual keys.

## Step 5: Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## That's It!

You can now:
- ✅ Create CBT journal entries
- ✅ View your history
- ✅ Get AI-powered therapeutic insights

## Troubleshooting

**"Failed to save entry"**
- Check your Supabase credentials in `.env.local`
- Make sure you ran the `supabase-schema.sql` script

**"Failed to analyze entry"**
- Check your Gemini API key in `.env.local`
- Make sure you have API credits available

**Port already in use**
- Run: `npm run dev -- -p 3001` (uses port 3001 instead)
