// Base user types
export interface User {
  id: string;
  email: string;
  role: 'student' | 'mentor' | 'admin';
  created_at: string;
  updated_at: string;
}

// Student profile
export interface Student {
  user_id: string;
  first_name: string;
  last_name: string;
  profile_picture_url?: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

// Mentor profile
export interface Mentor {
  user_id: string;
  first_name: string;
  last_name: string;
  profile_picture_url?: string;
  bio?: string;
  resume_url?: string;
  college_graduated?: string;
  college_studying?: string;
  hourly_rate_usd_cents: number;
  average_rating?: number;
  is_active: boolean;
  availability_status: 'available' | 'busy' | 'away';
  created_at: string;
  updated_at: string;
  specialties?: Specialty[];
}

// Specialty
export interface Specialty {
  id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

// Mentor availability
export interface MentorAvailability {
  id: string;
  mentor_id: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
  created_at: string;
  updated_at: string;
}

// Booking
export interface Booking {
  id: string;
  student_id: string;
  mentor_id: string;
  availability_slot_id?: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  price_usd_cents: number;
  status: 'pending' | 'confirmed' | 'completed' | 'canceled' | 'refunded';
  payment_id?: string;
  meeting_link?: string;
  student_notes?: string;
  mentor_notes?: string;
  created_at: string;
  updated_at: string;
  student?: Student;
  mentor?: Mentor;
}

// Payment
export interface Payment {
  id: string;
  booking_id: string;
  stripe_charge_id: string;
  amount_usd_cents: number;
  platform_commission_usd_cents: number;
  mentor_payout_usd_cents: number;
  status: 'initiated' | 'succeeded' | 'failed' | 'refunded';
  processed_at?: string;
  created_at: string;
  updated_at: string;
}

// Rating
export interface Rating {
  id: string;
  booking_id: string;
  student_id: string;
  mentor_id: string;
  score: number;
  comment?: string;
  created_at: string;
  updated_at: string;
}

// Chat conversation
export interface ConversationSession {
  id: string;
  user_id: string;
  title?: string;
  last_activity_at: string;
  created_at: string;
  updated_at: string;
}

// Chat message
export interface ChatMessage {
  id: string;
  conversation_id: string;
  user_id?: string;
  message_content: string;
  is_user_message: boolean;
  timestamp: string;
  ai_model_used?: string;
  token_usage?: number;
  created_at: string;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// Auth types
export interface AuthUser {
  id: string;
  email: string;
  role: 'student' | 'mentor';
  student?: Student;
  mentor?: Mentor;
}

// Form types
export interface SignUpForm {
  email: string;
  password: string;
  confirmPassword: string;
  role: 'student' | 'mentor';
  firstName: string;
  lastName: string;
}

export interface LoginForm {
  email: string;
  password: string;
}

// Booking form
export interface BookingForm {
  mentor_id: string;
  availability_slot_id: string;
  start_time: string;
  end_time: string;
  student_notes?: string;
}

// Mentor profile form
export interface MentorProfileForm {
  first_name: string;
  last_name: string;
  bio?: string;
  college_graduated?: string;
  college_studying?: string;
  hourly_rate_usd_cents: number;
  specialty_ids: string[];
}

// Student profile form
export interface StudentProfileForm {
  first_name: string;
  last_name: string;
  bio?: string;
}

// Filter types
export interface MentorFilters {
  specialty?: string;
  college?: string;
  minRating?: number;
  maxPrice?: number;
  availability?: string;
  university?: string[];
  subject?: string[];
}

// Constants
export const MENTOR_RATE_RANGE = {
  MIN: 500, // $5.00 in cents
  MAX: 2500, // $25.00 in cents
};

export const PLATFORM_COMMISSION_RATE = 0.15; // 15%

export const PAYOUT_THRESHOLD = 2000; // $20.00 in cents 