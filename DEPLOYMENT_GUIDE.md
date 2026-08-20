# 🚀 Complete Deployment Guide (Step by Step)

This guide will take your Component Library from your computer to the internet.

---

## Part 1: Install Git (if you don't have it)

### Check if Git is installed
Open **Terminal** (press `Cmd + Space`, type "Terminal", press Enter) and type:
```bash
git --version
```
If you see a version number, you're good. If not, download Git from:
https://git-scm.com/downloads

---

## Part 2: Create a GitHub Account

1. Go to **https://github.com**
2. Click **Sign up** (top right)
3. Enter your email, create a password, choose a username
4. Verify your email
5. Choose the **Free** plan

---

## Part 3: Create a GitHub Repository

1. Log in to GitHub
2. Click the **+** icon (top right) → **New repository**
3. Fill in:
   - **Repository name**: `component-library`
   - **Description**: `A reusable UI component library`
   - **Public** (recommended for free Vercel)
4. Click **Create repository**
5. **Keep this page open** — you'll need the URL

---

## Part 4: Push Your Code to GitHub

### Step 4.1: Open Terminal in your project folder
1. Open **Finder**
2. Navigate to: `/Users/dipadevice/Documents/Claude_Code/new-resources-component`
3. Right-click in the folder → **New Terminal at Folder**

### Step 4.2: Initialize Git and push
Copy and paste these commands **one at a time** into Terminal, pressing Enter after each:

```bash
# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Component Library"

# Connect to your GitHub repository (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/component-library.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**When prompted for username/password:**
- Username: your GitHub username
- Password: use a **Personal Access Token** (not your password)
  - Go to GitHub → Settings → Developer settings → Personal access tokens → Generate new token
  - Select **repo** scope
  - Copy the token and paste it as your password

---

## Part 5: Set Up Supabase (Database)

### Step 5.1: Create Supabase Account
1. Go to **https://supabase.com**
2. Click **Start your project** (top right)
3. Sign up with GitHub (easiest) or email
4. Verify your email

### Step 5.2: Create a New Project
1. Click **New project**
2. Fill in:
   - **Organization**: Create new or use default
   - **Project name**: `component-library`
   - **Database password**: Create a strong password (**save this somewhere!**)
   - **Region**: Choose closest to your users
3. Click **Create new project**
4. Wait 1-2 minutes for setup

### Step 5.3: Get Your API Keys
1. In your project dashboard, click **Settings** (gear icon, left sidebar)
2. Click **API**
3. Copy these two values:
   - **Project URL** (looks like: `https://xxxxxxxx.supabase.co`)
   - **Anon public key** (starts with `eyJ...`)
4. **Save these somewhere safe!**

### Step 5.4: Run Database Setup
1. In Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click **New query**
3. Copy and paste this SQL:

```sql
-- Components table
CREATE TABLE IF NOT EXISTS components (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT DEFAULT '',
  category TEXT DEFAULT '',
  thumbnail_url TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published')),
  html_content TEXT DEFAULT '',
  css_content TEXT DEFAULT '',
  js_content TEXT DEFAULT '',
  height INTEGER DEFAULT 500,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_components_slug ON components(slug);
CREATE INDEX IF NOT EXISTS idx_components_status ON components(status);
CREATE INDEX IF NOT EXISTS idx_components_category ON components(category);
CREATE INDEX IF NOT EXISTS idx_components_updated_at ON components(updated_at DESC);

-- Enable Row Level Security
ALTER TABLE components ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access on components" ON components FOR SELECT USING (true);
CREATE POLICY "Allow public read access on categories" ON categories FOR SELECT USING (true);

-- Allow all operations (for admin)
CREATE POLICY "Allow all operations on components" ON components FOR ALL USING (true);
CREATE POLICY "Allow all operations on categories" ON categories FOR ALL USING (true);
```

4. Click **Run** (or press `Cmd + Enter`)
5. You should see "Success" message

### Step 5.5: Add Sample Data
1. Click **New query** (top left)
2. Paste the contents of `supabase/seed.sql` file
3. Click **Run**
4. You should see "Success" message

---

## Part 6: Deploy to Vercel

### Step 6.1: Create Vercel Account
1. Go to **https://vercel.com**
2. Click **Sign Up**
3. Click **Continue with GitHub** (this connects your GitHub)
4. Authorize Vercel to access your repositories

### Step 6.2: Import Your Project
1. In Vercel dashboard, click **Add new...** → **Project**
2. Find your `component-library` repository
3. Click **Import**

### Step 6.3: Add Environment Variables
**This is the most important step!**

1. Before clicking Deploy, click **Environment Variables**
2. Add these two variables:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL (from Step 5.3) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase Anon Key (from Step 5.3) |

3. Click **Add** after each one
4. Make sure both are added before continuing

### Step 6.4: Deploy
1. Click **Deploy**
2. Wait 1-2 minutes for build
3. You'll see "Congratulations!" with your live URL
4. Click the URL to see your site! 🎉

---

## Part 7: Your Site is Live!

Your Component Library is now available at:
`https://component-library.vercel.app`

### What you can do now:
- **View your site**: Click the URL
- **Add components**: Use the "New Component" button
- **Share with others**: Send them the URL
- **Edit content**: Changes save to Supabase database

### To update your site later:
1. Make changes in your code
2. Open Terminal in your project folder
3. Run:
```bash
git add .
git commit -m "Description of changes"
git push
```
4. Vercel automatically deploys your changes! 🚀

---

## Troubleshooting

### "Permission denied" when pushing to GitHub
- You need a Personal Access Token, not your password
- Follow Step 4.2 instructions

### Site shows "Application Error"
- Check if environment variables are set correctly in Vercel
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables

### Database errors
- Make sure you ran both SQL queries in Supabase (Steps 5.4 and 5.5)
- Check that your Supabase URL and Key are correct

### Need help?
- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
- GitHub Help: https://docs.github.com
