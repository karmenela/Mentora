# Database Setup for Mentora

## Setting Up Your Database

This guide will help you set up the database tables for Mentora.

## Step 1: Set Up Database Schema

**IMPORTANT**: If you've already run the database setup before, you need to reset it first:

1. **Go to your Supabase Dashboard**: https://supabase.com/dashboard
2. **Select your project** (the one with URL: `https://lurjsrhsskmyajxrvuow.supabase.co`)
3. **Navigate to SQL Editor**

### Option A: Reset and Recreate (Recommended if you've run setup before)
4. **Copy and paste the SQL script** from `reset-database.sql`
5. **Click "Run"** to drop existing tables
6. **Then copy and paste the SQL script** from `database-setup.sql`
7. **Click "Run"** to create the corrected schema

### Option B: Fresh Setup (if this is your first time)
4. **Copy and paste the SQL script** from `database-setup.sql`
5. **Click "Run"** to execute the script

## Step 2: Test Your Setup

1. **Start your development server**: `npm run dev`
2. **Try signing up** with email and password
3. **Your authentication should work!**

## What's Included

- ✅ **Supabase Auth Integration**: Uses built-in `auth.users` table
- ✅ **Profile Tables**: Separate `students` and `mentors` tables
- ✅ **Email/Password Authentication**: Simple and reliable
- ✅ **Row Level Security (RLS)**: Secure access control
- ✅ **Proper Relationships**: All tables properly linked

## Database Schema

The database now includes these tables:
- `auth.users` - **Managed by Supabase Auth** (automatic)
- `students` - Student-specific profile data (references `auth.users.id`)
- `mentors` - Mentor-specific profile data (references `auth.users.id`)
- `specialties` - Available mentor specialties
- `mentor_specialties` - Many-to-many relationship
- `mentor_availability` - Available time slots
- `bookings` - Meeting bookings
- `payments` - Payment records
- `ratings` - Mentor ratings
- `conversation_sessions` - AI chat sessions
- `chat_messages` - Individual chat messages

## Cleanup

After setting up the database, you can delete these temporary files:
- `database-setup.sql`
- `setup-database.js`
- `DATABASE_SETUP.md`

## Next Steps

Once the database is set up, you can:
1. Test user registration and login
2. Add mentor profiles
3. Test the booking system
4. Set up payment integration
5. Configure the AI chatbot