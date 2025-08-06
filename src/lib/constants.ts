// Application constants
export const APP_NAME = 'Mentora';
export const APP_DESCRIPTION = 'Your College Journey, Simplified.';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// Pricing constants
export const MENTOR_RATE_RANGE = {
  MIN: 500, // $5.00 in cents
  MAX: 2500, // $25.00 in cents
};

export const PLATFORM_COMMISSION_RATE = 0.15; // 15%
export const PAYOUT_THRESHOLD = 2000; // $20.00 in cents

// File upload constants
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

// Session constants
export const SESSION_DURATION = 60; // minutes
export const MAX_SESSION_DURATION = 120; // minutes

// Pagination constants
export const ITEMS_PER_PAGE = 12;
export const MAX_PAGES = 50;

// Search constants
export const SEARCH_DEBOUNCE_MS = 300;
export const MIN_SEARCH_LENGTH = 2;

// Validation constants
export const MIN_PASSWORD_LENGTH = 8;
export const MAX_BIO_LENGTH = 500;
export const MAX_NAME_LENGTH = 100;

// Specialties (for MVP)
export const SPECIALTIES = [
  { id: '1', name: 'Common App Essays', description: 'Help with Common Application essays' },
  { id: '2', name: 'College Selection', description: 'Guidance on choosing the right colleges' },
  { id: '3', name: 'Interview Prep', description: 'Preparation for college interviews' },
  { id: '4', name: 'SAT/ACT Prep', description: 'Test preparation strategies' },
  { id: '5', name: 'Financial Aid', description: 'Understanding financial aid and scholarships' },
  { id: '6', name: 'Extracurricular Planning', description: 'Building a strong extracurricular profile' },
  { id: '7', name: 'Ivy League Applications', description: 'Specialized guidance for Ivy League schools' },
  { id: '8', name: 'STEM Applications', description: 'Applications for STEM programs' },
  { id: '9', name: 'Arts Applications', description: 'Applications for arts and creative programs' },
  { id: '10', name: 'International Applications', description: 'Guidance for international students' },
];

// College categories (for MVP)
export const COLLEGE_CATEGORIES = [
  'Ivy League',
  'Public Universities',
  'Private Universities',
  'Liberal Arts Colleges',
  'Community Colleges',
  'International Universities',
];

// Time zones (common ones for MVP)
export const TIME_ZONES = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
  { value: 'Europe/Paris', label: 'Central European Time (CET)' },
  { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
  { value: 'Asia/Shanghai', label: 'China Standard Time (CST)' },
  { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' },
];

// AI Chatbot constants
export const AI_MODEL = 'gpt-3.5-turbo';
export const MAX_TOKENS = 1000;
export const TEMPERATURE = 0.7;

// Error messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION: 'Please check your input and try again.',
  EMAIL_IN_USE: 'This email is already registered.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  WEAK_PASSWORD: 'Password is too weak. Please choose a stronger password.',
  FILE_TOO_LARGE: 'File is too large. Please choose a smaller file.',
  INVALID_FILE_TYPE: 'Invalid file type. Please choose a different file.',
  BOOKING_CONFLICT: 'This time slot is no longer available.',
  PAYMENT_FAILED: 'Payment failed. Please try again.',
  SESSION_EXPIRED: 'Your session has expired. Please log in again.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  ACCOUNT_CREATED: 'Account created successfully!',
  LOGIN_SUCCESS: 'Welcome back!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  BOOKING_CREATED: 'Booking confirmed!',
  PAYMENT_SUCCESS: 'Payment processed successfully!',
  AVAILABILITY_UPDATED: 'Availability updated successfully!',
  MESSAGE_SENT: 'Message sent successfully!',
  PASSWORD_RESET: 'Password reset email sent!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
};

// Navigation items
export const STUDENT_NAV_ITEMS = [
  { name: 'Dashboard', href: '/student', icon: 'Home' },
  { name: 'Find Mentors', href: '/student/mentors', icon: 'Users' },
  { name: 'My Bookings', href: '/student/bookings', icon: 'Calendar' },
  { name: 'AI Chat', href: '/ai-chatbot', icon: 'MessageCircle' },
  { name: 'Profile', href: '/student/profile', icon: 'User' },
];

export const MENTOR_NAV_ITEMS = [
  { name: 'Dashboard', href: '/mentor', icon: 'Home' },
  { name: 'My Availability', href: '/mentor/availability', icon: 'Calendar' },
  { name: 'My Bookings', href: '/mentor/bookings', icon: 'Clock' },
  { name: 'Earnings', href: '/mentor/earnings', icon: 'DollarSign' },
  { name: 'Profile', href: '/mentor/profile', icon: 'User' },
];

// Social media links
export const SOCIAL_LINKS = {
  TWITTER: 'https://twitter.com/mentora',
  LINKEDIN: 'https://linkedin.com/company/mentora',
  INSTAGRAM: 'https://instagram.com/mentora',
  FACEBOOK: 'https://facebook.com/mentora',
};

// Contact information
export const CONTACT_INFO = {
  EMAIL: 'support@mentora.com',
  PHONE: '+1 (555) 123-4567',
  ADDRESS: '123 College Street, Education City, EC 12345',
};

// Legal links
export const LEGAL_LINKS = {
  PRIVACY_POLICY: '/privacy',
  TERMS_OF_SERVICE: '/terms',
  COOKIE_POLICY: '/cookies',
  REFUND_POLICY: '/refunds',
}; 