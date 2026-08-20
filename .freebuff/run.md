# Component Resource Library — Run Doc

## Local Development

### Prerequisites
- Node.js 18+
- Supabase account (free tier works)

### Setup
1. Create a Supabase project at https://app.supabase.com
2. Run the SQL migration in Supabase SQL Editor:
   - Copy contents of `supabase/migrations/001_initial_schema.sql`
   - Copy contents of `supabase/seed.sql`
3. Copy `.env.example` to `.env.local` and fill in your Supabase credentials
4. Install dependencies: `npm install`
5. Run dev server: `npm run dev`

### Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Deploy to Vercel

### Option A: GitHub Integration (Recommended)
1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
```

### Database Migration on Vercel
The first deployment will need the database schema. Run the SQL files in Supabase SQL Editor:
1. `supabase/migrations/001_initial_schema.sql` (create tables)
2. `supabase/seed.sql` (seed sample data)

## PM2 (Alternative for VPS)
```bash
npm run build
npx pm2 start node_modules/next/dist/bin/next --name preview -- start -p 3000
npx pm2 status
npx pm2 logs preview
npx pm2 stop preview && npx pm2 delete preview
```
