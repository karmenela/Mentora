-- Fix for the database trigger issue
-- Run this in your Supabase SQL Editor

-- First, let's check if the trigger exists and drop it if it does
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Drop the function if it exists
DROP FUNCTION IF EXISTS public.handle_new_user();

-- Create a better version of the function that handles errors properly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    -- Insert into profiles table with proper error handling
    INSERT INTO public.profiles (
        id, 
        email, 
        role, 
        first_name, 
        last_name, 
        school, 
        college
    ) VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'role', 'student')::user_role,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'school', ''),
        COALESCE(NEW.raw_user_meta_data->>'college', '')
    );
    
    RETURN NEW;
EXCEPTION
    WHEN OTHERS THEN
        -- Log the error but don't fail the user creation
        RAISE LOG 'Error creating profile for user %: %', NEW.id, SQLERRM;
        RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger again
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Also, let's make sure the profiles table has the right structure
-- Check if we need to add any missing columns
DO $$
BEGIN
    -- Add school column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'school') THEN
        ALTER TABLE public.profiles ADD COLUMN school VARCHAR(255);
    END IF;
    
    -- Add college column if it doesn't exist
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'college') THEN
        ALTER TABLE public.profiles ADD COLUMN college VARCHAR(255);
    END IF;
END $$;

-- Make sure the profiles table allows NULL values for optional fields
ALTER TABLE public.profiles ALTER COLUMN first_name DROP NOT NULL;
ALTER TABLE public.profiles ALTER COLUMN last_name DROP NOT NULL;
ALTER TABLE public.profiles ALTER COLUMN school DROP NOT NULL;
ALTER TABLE public.profiles ALTER COLUMN college DROP NOT NULL; 