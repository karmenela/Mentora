-- Verification Script for Mentora Database Setup
-- Run this to check if everything was created correctly

-- 1. Check if profiles table exists
SELECT 'Profiles table exists: ' || CASE WHEN EXISTS (
    SELECT FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'profiles'
) THEN 'YES' ELSE 'NO' END as status;

-- 2. Check if the trigger function exists
SELECT 'Trigger function exists: ' || CASE WHEN EXISTS (
    SELECT FROM information_schema.routines 
    WHERE routine_schema = 'public' 
    AND routine_name = 'handle_new_user'
) THEN 'YES' ELSE 'NO' END as status;

-- 3. Check if the trigger exists
SELECT 'Trigger exists: ' || CASE WHEN EXISTS (
    SELECT FROM information_schema.triggers 
    WHERE trigger_name = 'on_auth_user_created'
) THEN 'YES' ELSE 'NO' END as status;

-- 4. List all columns in profiles table
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_schema = 'public' 
AND table_name = 'profiles'
ORDER BY ordinal_position;

-- 5. Count existing profiles
SELECT COUNT(*) as total_profiles FROM public.profiles;

-- 6. Show all RLS policies on profiles table
SELECT 
    policyname,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename = 'profiles';

