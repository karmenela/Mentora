-- Mentora Clean Database Schema
-- This script creates a unified profiles table for all users
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing tables if you want to start fresh (CAREFUL - this deletes data!)
-- Uncomment these lines if you want to completely reset the database
-- DROP TABLE IF EXISTS chat_messages CASCADE;
-- DROP TABLE IF EXISTS conversation_sessions CASCADE;
-- DROP TABLE IF EXISTS ratings CASCADE;
-- DROP TABLE IF EXISTS mentor_payouts CASCADE;
-- DROP TABLE IF EXISTS payout_batches CASCADE;
-- DROP TABLE IF EXISTS payments CASCADE;
-- DROP TABLE IF EXISTS bookings CASCADE;
-- DROP TABLE IF EXISTS mentor_availability CASCADE;
-- DROP TABLE IF EXISTS mentor_specialties CASCADE;
-- DROP TABLE IF EXISTS specialties CASCADE;
-- DROP TABLE IF EXISTS mentors CASCADE;
-- DROP TABLE IF EXISTS students CASCADE;
-- DROP TABLE IF EXISTS profiles CASCADE;

-- 1. Unified Profiles Table
-- This table stores all user profile information for both students and mentors
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK (role IN ('student', 'mentor', 'admin')) NOT NULL DEFAULT 'student',
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    profile_picture_url TEXT,
    bio TEXT,
    
    -- Student-specific fields
    school VARCHAR(255),
    
    -- Mentor-specific fields
    college_graduated VARCHAR(255),
    college_studying VARCHAR(255),
    resume_url TEXT,
    hourly_rate_usd_cents INTEGER CHECK (hourly_rate_usd_cents >= 500 AND hourly_rate_usd_cents <= 2500),
    average_rating NUMERIC(2,1) CHECK (average_rating >= 0 AND average_rating <= 5),
    is_active BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Specialties table
CREATE TABLE IF NOT EXISTS public.specialties (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Mentor specialties junction table
CREATE TABLE IF NOT EXISTS public.mentor_specialties (
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    specialty_id UUID REFERENCES public.specialties(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (mentor_id, specialty_id)
);

-- 4. Mentor availability table
CREATE TABLE IF NOT EXISTS public.mentor_availability (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    is_booked BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Bookings table
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    availability_slot_id UUID REFERENCES public.mentor_availability(id) ON DELETE SET NULL,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    duration_minutes INTEGER NOT NULL,
    price_usd_cents INTEGER NOT NULL,
    status TEXT CHECK (status IN ('pending', 'confirmed', 'completed', 'canceled', 'refunded')) NOT NULL DEFAULT 'pending',
    payment_id UUID,
    meeting_link TEXT,
    student_notes TEXT,
    mentor_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Payments table
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE UNIQUE NOT NULL,
    stripe_charge_id VARCHAR(255) UNIQUE NOT NULL,
    amount_usd_cents INTEGER NOT NULL,
    platform_commission_usd_cents INTEGER NOT NULL,
    mentor_payout_usd_cents INTEGER NOT NULL,
    status TEXT CHECK (status IN ('initiated', 'succeeded', 'failed', 'refunded')) NOT NULL DEFAULT 'initiated',
    processed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Payout batches table
CREATE TABLE IF NOT EXISTS public.payout_batches (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    total_amount_usd_cents INTEGER NOT NULL,
    payout_method VARCHAR(50),
    status TEXT CHECK (status IN ('pending', 'sent', 'failed')) NOT NULL DEFAULT 'pending',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    processed_at TIMESTAMPTZ,
    transaction_id VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Mentor payouts table
CREATE TABLE IF NOT EXISTS public.mentor_payouts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    payment_id UUID REFERENCES public.payments(id) ON DELETE CASCADE UNIQUE NOT NULL,
    amount_usd_cents INTEGER NOT NULL,
    payout_batch_id UUID REFERENCES public.payout_batches(id) ON DELETE SET NULL,
    status TEXT CHECK (status IN ('pending', 'processed', 'failed')) NOT NULL DEFAULT 'pending',
    processed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Ratings table
CREATE TABLE IF NOT EXISTS public.ratings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE UNIQUE NOT NULL,
    student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    mentor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    score INTEGER NOT NULL CHECK (score >= 1 AND score <= 5),
    comment TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Conversation sessions table
CREATE TABLE IF NOT EXISTS public.conversation_sessions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(255),
    last_activity_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Chat messages table
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    conversation_id UUID REFERENCES public.conversation_sessions(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    message_content TEXT NOT NULL,
    is_user_message BOOLEAN NOT NULL,
    timestamp TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    ai_model_used VARCHAR(100),
    token_usage INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_mentor_availability_mentor_id ON public.mentor_availability(mentor_id);
CREATE INDEX IF NOT EXISTS idx_mentor_availability_start_time ON public.mentor_availability(start_time);
CREATE INDEX IF NOT EXISTS idx_bookings_student_id ON public.bookings(student_id);
CREATE INDEX IF NOT EXISTS idx_bookings_mentor_id ON public.bookings(mentor_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_payments_booking_id ON public.payments(booking_id);
CREATE INDEX IF NOT EXISTS idx_ratings_mentor_id ON public.ratings(mentor_id);
CREATE INDEX IF NOT EXISTS idx_conversation_sessions_user_id ON public.conversation_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_conversation_id ON public.chat_messages(conversation_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers to all tables
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_specialties_updated_at ON public.specialties;
CREATE TRIGGER update_specialties_updated_at BEFORE UPDATE ON public.specialties FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_mentor_availability_updated_at ON public.mentor_availability;
CREATE TRIGGER update_mentor_availability_updated_at BEFORE UPDATE ON public.mentor_availability FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_bookings_updated_at ON public.bookings;
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON public.bookings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_payments_updated_at ON public.payments;
CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_payout_batches_updated_at ON public.payout_batches;
CREATE TRIGGER update_payout_batches_updated_at BEFORE UPDATE ON public.payout_batches FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_mentor_payouts_updated_at ON public.mentor_payouts;
CREATE TRIGGER update_mentor_payouts_updated_at BEFORE UPDATE ON public.mentor_payouts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_ratings_updated_at ON public.ratings;
CREATE TRIGGER update_ratings_updated_at BEFORE UPDATE ON public.ratings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_conversation_sessions_updated_at ON public.conversation_sessions;
CREATE TRIGGER update_conversation_sessions_updated_at BEFORE UPDATE ON public.conversation_sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default specialties
INSERT INTO public.specialties (name, description) VALUES
('Common App Essays', 'Help with Common Application essay writing and editing'),
('STEM Applications', 'Specialized guidance for STEM program applications'),
('Liberal Arts', 'Guidance for liberal arts and humanities programs'),
('Ivy League', 'Specialized coaching for Ivy League applications'),
('Interview Prep', 'Mock interviews and interview preparation'),
('Financial Aid', 'Guidance on scholarships and financial aid applications'),
('International Students', 'Specialized support for international student applications'),
('Transfer Students', 'Guidance for college transfer applications'),
('SAT/ACT Prep', 'Test preparation strategies and guidance'),
('Extracurricular Planning', 'Building a strong extracurricular profile')
ON CONFLICT (name) DO NOTHING;

-- Set up Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.specialties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_specialties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payout_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentor_payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
DROP POLICY IF EXISTS "Everyone can view specialties" ON public.specialties;
DROP POLICY IF EXISTS "Everyone can view mentor specialties" ON public.mentor_specialties;
DROP POLICY IF EXISTS "Everyone can view mentor availability" ON public.mentor_availability;
DROP POLICY IF EXISTS "Mentors can manage own availability" ON public.mentor_availability;
DROP POLICY IF EXISTS "Users can view own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Students can create bookings" ON public.bookings;
DROP POLICY IF EXISTS "Users can view own payments" ON public.payments;
DROP POLICY IF EXISTS "Everyone can view ratings" ON public.ratings;
DROP POLICY IF EXISTS "Students can create ratings for own bookings" ON public.ratings;
DROP POLICY IF EXISTS "Users can manage own conversations" ON public.conversation_sessions;
DROP POLICY IF EXISTS "Users can view own chat messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Users can create messages in own conversations" ON public.chat_messages;

-- Create RLS policies
-- Profiles: Users can read all profiles, but only edit their own
CREATE POLICY "Users can view all profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Specialties: Everyone can read
CREATE POLICY "Everyone can view specialties" ON public.specialties FOR SELECT USING (true);

-- Mentor specialties: Everyone can read
CREATE POLICY "Everyone can view mentor specialties" ON public.mentor_specialties FOR SELECT USING (true);

-- Mentor availability: Everyone can read, mentors can manage their own
CREATE POLICY "Everyone can view mentor availability" ON public.mentor_availability FOR SELECT USING (true);
CREATE POLICY "Mentors can manage own availability" ON public.mentor_availability FOR ALL USING (auth.uid() = mentor_id);

-- Bookings: Users can view their own bookings
CREATE POLICY "Users can view own bookings" ON public.bookings FOR SELECT USING (auth.uid() = student_id OR auth.uid() = mentor_id);
CREATE POLICY "Students can create bookings" ON public.bookings FOR INSERT WITH CHECK (auth.uid() = student_id);

-- Payments: Users can view payments for their bookings
CREATE POLICY "Users can view own payments" ON public.payments FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.bookings 
        WHERE bookings.id = payments.booking_id 
        AND (bookings.student_id = auth.uid() OR bookings.mentor_id = auth.uid())
    )
);

-- Ratings: Everyone can read, students can create for their bookings
CREATE POLICY "Everyone can view ratings" ON public.ratings FOR SELECT USING (true);
CREATE POLICY "Students can create ratings for own bookings" ON public.ratings FOR INSERT WITH CHECK (
    auth.uid() = student_id AND
    EXISTS (
        SELECT 1 FROM public.bookings 
        WHERE bookings.id = ratings.booking_id 
        AND bookings.student_id = auth.uid()
    )
);

-- Conversation sessions: Users can manage their own
CREATE POLICY "Users can manage own conversations" ON public.conversation_sessions FOR ALL USING (auth.uid() = user_id);

-- Chat messages: Users can view messages in their conversations
CREATE POLICY "Users can view own chat messages" ON public.chat_messages FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM public.conversation_sessions 
        WHERE conversation_sessions.id = chat_messages.conversation_id 
        AND conversation_sessions.user_id = auth.uid()
    )
);
CREATE POLICY "Users can create messages in own conversations" ON public.chat_messages FOR INSERT WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.conversation_sessions 
        WHERE conversation_sessions.id = chat_messages.conversation_id 
        AND conversation_sessions.user_id = auth.uid()
    )
);

-- Create a function to automatically create a profile when a user signs up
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

-- Create trigger to automatically create profile on user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;

-- Display success message
DO $$
BEGIN
    RAISE NOTICE 'Database schema setup completed successfully!';
    RAISE NOTICE 'The profiles table will automatically be populated when users sign up.';
    RAISE NOTICE 'Remember to configure your Supabase Auth settings.';
END $$;

