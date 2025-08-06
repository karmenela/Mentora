import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helper functions
export const auth = {
  // Sign up with email and password
  signUp: async (email: string, password: string, userData: { 
    first_name: string; 
    last_name: string; 
    role: 'student' | 'mentor';
    school?: string;
    college?: string;
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    });
    return { data, error };
  },

  // Sign in with email and password
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  },

  // Sign out
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get current user
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  // Get current session
  getCurrentSession: async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  },

  // Reset password
  resetPassword: async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`
    });
    return { data, error };
  },

  // Update password
  updatePassword: async (password: string) => {
    const { data, error } = await supabase.auth.updateUser({
      password
    });
    return { data, error };
  }
};

// Database helper functions
export const db = {
  // Get user profile
  getUserProfile: async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    return { data, error };
  },

  // Update user profile
  updateUserProfile: async (userId: string, updates: any) => {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId);
    return { data, error };
  },

  // Get mentors
  getMentors: async () => {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        mentor_specialties(
          specialty:specialties(*)
        )
      `)
      .eq('role', 'mentor')
      .eq('is_active', true);
    return { data, error };
  },

  // Get mentor by ID
  getMentorById: async (mentorId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        mentor_specialties(
          specialty:specialties(*)
        )
      `)
      .eq('id', mentorId)
      .eq('role', 'mentor')
      .single();
    return { data, error };
  },

  // Get specialties
  getSpecialties: async () => {
    const { data, error } = await supabase
      .from('specialties')
      .select('*')
      .order('name');
    return { data, error };
  },

  // Get mentor availability
  getMentorAvailability: async (mentorId: string) => {
    const { data, error } = await supabase
      .from('mentor_availability')
      .select('*')
      .eq('mentor_id', mentorId)
      .eq('is_booked', false)
      .gte('start_time', new Date().toISOString())
      .order('start_time');
    return { data, error };
  },

  // Create booking
  createBooking: async (bookingData: {
    student_id: string;
    mentor_id: string;
    availability_slot_id?: string;
    start_time: string;
    end_time: string;
    duration_minutes: number;
    price_usd_cents: number;
  }) => {
    const { data, error } = await supabase
      .from('bookings')
      .insert(bookingData)
      .select()
      .single();
    return { data, error };
  },

  // Get user bookings
  getUserBookings: async (userId: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        student:profiles!bookings_student_id_fkey(*),
        mentor:profiles!bookings_mentor_id_fkey(*)
      `)
      .or(`student_id.eq.${userId},mentor_id.eq.${userId}`)
      .order('created_at', { ascending: false });
    return { data, error };
  }
}; 