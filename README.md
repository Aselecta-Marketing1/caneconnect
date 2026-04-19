# CaneConnect AI

AI-powered alumni matching for University of Miami students.

## Stack
- Next.js 14 (App Router)
- OpenAI text-embedding-3-small (vector matching)
- Anthropic Claude API (match explanations)
- Supabase + pgvector (vector database)
- Netlify (hosting)

## Setup

### 1. Install
```bash
npm install
```

### 2. Environment Variables
Copy `.env.local.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`

### 3. Supabase
Run `supabase-schema.sql` in your Supabase SQL editor to create all tables and the vector similarity function.

### 4. Seed Alumni (optional)
```bash
curl -X POST http://localhost:3000/api/seed
```

### 5. Run
```bash
npm run dev
```

## Demo Mode
Works without Supabase — uses 10 mock alumni profiles with live cosine similarity. Still requires OpenAI + Anthropic keys.

## Deploy to Netlify
1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Build command: `npm run build` | Publish dir: `.next`
4. Add all env vars in Netlify → Site Settings → Environment Variables
5. Deploy

## Adding Real Alumni
Insert directly into Supabase `alumni` table. Each row needs a `bio`, `skills`, and other profile fields. Hit `/api/seed` pattern to generate and store embeddings.
