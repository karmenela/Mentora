# Mentora Database Setup Guide

## Step-by-Step Instructions

### Step 1: Clean Up Existing Database (If Needed)

If you have conflicting tables or want to start fresh, run this in your Supabase SQL Editor:

```sql
-- Drop all existing tables (this will delete all data!)
DROP TABLE IF EXISTS chat_messages CASCADE;
DROP TABLE IF EXISTS conversation_sessions CASCADE;
DROP TABLE IF EXISTS ratings CASCADE;
DROP TABLE IF EXISTS mentor_payouts CASCADE;
DROP TABLE IF EXISTS payout_batches CASCADE;
DROP TABLE IF EXISTS payments CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS mentor_availability CASCADE;
DROP TABLE IF EXISTS mentor_specialties CASCADE;
DROP TABLE IF EXISTS specialties CASCADE;
DROP TABLE IF EXISTS mentors CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Also drop the old trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();
```

### Step 2: Run the Clean Database Schema

1. Open your Supabase Dashboard
2. Go to **SQL Editor**
3. Click **New Query**
4. Copy the entire contents of `database-schema-clean.sql`
5. Paste it into the SQL Editor
6. Click **Run** (or press Ctrl+Enter / Cmd+Enter)
7. Wait for the success message

### Step 3: Verify the Setup

Run the verification script to check if everything was created correctly:

1. In SQL Editor, create a new query
2. Copy the contents of `verify-database-setup.sql`
3. Paste and run it
4. Check the results:
   - **Profiles table exists**: Should say "YES"
   - **Trigger function exists**: Should say "YES"
   - **Trigger exists**: Should say "YES"
   - You should see all the columns listed
   - RLS policies should be shown

### Step 4: Configure Supabase Auth Settings

1. Go to **Authentication** → **Settings**
2. **Site URL**: Set to `http://localhost:3000`
3. **Redirect URLs**: Add `http://localhost:3000/auth/callback`
4. **Email Auth**: Make sure it's enabled
5. **Email Confirmation**: You can disable this for testing (or keep it enabled)

### Step 5: Test the Authentication Flow

1. **Sign Up**:
   - Go to `http://localhost:3000/auth?mode=signup`
   - Fill in the form (choose Student or Mentor role)
   - Submit the form
   - Check Supabase → Table Editor → `profiles` table
   - You should see your new user profile!

2. **Sign In**:
   - Go to `http://localhost:3000/auth`
   - Enter your email and password
   - Should redirect to the appropriate dashboard

### Troubleshooting

**Problem**: Trigger not created
**Solution**: Make sure you have the correct permissions. Run the trigger creation part separately:

```sql
-- Create the trigger function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, role, first_name, last_name, school, college_graduated, college_studying)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'role', 'student'),
        NEW.raw_user_meta_data->>'first_name',
        NEW.raw_user_meta_data->>'last_name',
        NEW.raw_user_meta_data->>'school',
        NEW.raw_user_meta_data->>'college_graduated',
        NEW.raw_user_meta_data->>'college_studying'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

**Problem**: Users not appearing in profiles table
**Solution**: Check if the trigger is working by running the verification script

**Problem**: Permission errors
**Solution**: Make sure you ran the GRANT statements at the end of the schema script

## What Changed

### Before:
- Multiple tables: `users`, `students`, `mentors`, `profiles`
- Confusing schema with duplicated data
- Google OAuth adding complexity

### After:
- Single `profiles` table for all users
- Clean role-based system (student/mentor/admin)
- Simple email/password authentication
- Automatic profile creation via database trigger

## Database Structure

The new unified `profiles` table contains:
- **Common fields**: id, email, role, first_name, last_name, profile_picture_url, bio
- **Student fields**: school
- **Mentor fields**: college_graduated, college_studying, resume_url, hourly_rate_usd_cents, average_rating, is_active
- **Timestamps**: created_at, updated_at

When a user signs up as a student, only the student fields are filled. When they sign up as a mentor, only the mentor fields are filled. This is clean and organized!

