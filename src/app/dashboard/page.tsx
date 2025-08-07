'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/auth');
        return;
      }

      // Determine user role and redirect accordingly
      const userRole = user.user_metadata?.role;
      
      if (userRole === 'student') {
        router.push('/dashboard/student');
      } else if (userRole === 'mentor') {
        router.push('/dashboard/mentor');
      } else {
        // Default to student dashboard if role is not set
        router.push('/dashboard/student');
      }
    }
  }, [user, loading, router]);

  // Show loading while determining redirect
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lighter to-white">
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-neutral-medium">Loading your dashboard...</p>
        </div>
      </div>
    </div>
  );
} 