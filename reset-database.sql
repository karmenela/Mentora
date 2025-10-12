-- Reset Database Schema for Mentora
-- This script drops existing tables and recreates them with the correct schema

-- Drop existing tables in reverse dependency order
DROP TABLE IF EXISTS chat_messages CASCADE;
DROP TABLE IF EXISTS conversation_sessions CASCADE;
DROP TABLE IF EXISTS ratings CASCADE;
DROP TABLE IF EXISTS payments CASCADE;
DROP TABLE IF EXISTS bookings CASCADE;
DROP TABLE IF EXISTS mentor_availability CASCADE;
DROP TABLE IF EXISTS mentor_specialties CASCADE;
DROP TABLE IF EXISTS specialties CASCADE;
DROP TABLE IF EXISTS mentors CASCADE;
DROP TABLE IF EXISTS students CASCADE;

-- Note: We don't drop the custom 'users' table here because it might not exist
-- If you have a custom users table that conflicts, drop it manually:
-- DROP TABLE IF EXISTS users CASCADE;

-- Now run the corrected database-setup.sql script
-- Copy and paste the contents of database-setup.sql here, or run it separately