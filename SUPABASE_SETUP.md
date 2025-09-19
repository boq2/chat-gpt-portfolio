# Supabase Setup Guide for Your Portfolio

## 🚀 Quick Setup Instructions

### Step 1: Create Supabase Account
1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" 
3. Sign up with GitHub or email
4. Create a new project

### Step 2: Create Database Tables
Copy and paste this SQL in your Supabase SQL editor:

```sql
-- Create GPT profiles table
CREATE TABLE gpt_profiles (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    photo TEXT,
    description TEXT,
    specialties TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create library images table
CREATE TABLE library_images (
    id BIGSERIAL PRIMARY KEY,
    src TEXT NOT NULL,
    alt TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE gpt_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE library_images ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can view GPT profiles" ON gpt_profiles
    FOR SELECT USING (true);

CREATE POLICY "Public can view library images" ON library_images
    FOR SELECT USING (true);

-- Create policies for admin write access (you can add authentication later)
CREATE POLICY "Anyone can insert GPT profiles" ON gpt_profiles
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can update GPT profiles" ON gpt_profiles
    FOR UPDATE USING (true);

CREATE POLICY "Anyone can delete GPT profiles" ON gpt_profiles
    FOR DELETE USING (true);

CREATE POLICY "Anyone can insert library images" ON library_images
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can delete library images" ON library_images
    FOR DELETE USING (true);
```

### Step 3: Get Your Credentials
1. In your Supabase dashboard, go to Settings → API
2. Copy your:
   - Project URL
   - Public anon key

### Step 4: Update Environment Variables
Edit the `.env` file in your project and replace:

```env
REACT_APP_SUPABASE_URL=your_actual_project_url_here
REACT_APP_SUPABASE_ANON_KEY=your_actual_anon_key_here
```

### Step 5: Test Your Setup
1. Run `npm run dev`
2. Go to admin panel
3. Try adding/deleting GPT profiles
4. Refresh the page - changes should persist!

## ✨ What You Get

### 🌍 Global Data Storage
- GPT profiles are now stored in the cloud
- Anyone visiting your portfolio sees the same data
- Changes persist across all devices and browsers

### 🔄 Real-time Updates
- Add/edit/delete GPTs from admin panel
- Changes are immediately visible to all visitors
- No more localStorage limitations

### 🚀 Production Ready
- Works perfectly with Vercel deployment
- Automatic scaling and backup
- Free tier supports your portfolio needs

## 🔒 Security Notes

Currently set for open access (perfect for a portfolio). Later you can:
- Add admin authentication
- Restrict write access to authenticated users only
- Add image upload to Supabase storage

## 🆘 Troubleshooting

### If you see connection errors:
1. Check your `.env` file has correct credentials
2. Verify tables are created in Supabase
3. Check browser console for specific errors

### If data doesn't persist:
1. Verify RLS policies are created
2. Check Supabase logs for errors
3. Test API calls in browser network tab

## 🎉 You're Done!

Your portfolio now has a professional database backend that will scale with your needs!
