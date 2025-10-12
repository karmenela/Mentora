'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isCheckingRole, setIsCheckingRole] = useState(false);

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
        // If no role is assigned, show role selection
        setIsCheckingRole(false); // Don't show loading, show role selection
      }
    }
  }, [user, loading, router]);

  const handleRoleSelection = async (role: 'student' | 'mentor') => {
    try {
      setIsCheckingRole(true); // Show loading while updating
      
      // Update user metadata with selected role
      const { error } = await supabase.auth.updateUser({
        data: { role }
      });

      if (error) {
        console.error('Error updating user role:', error);
        setIsCheckingRole(false);
        return;
      }

      // Redirect to appropriate dashboard
      if (role === 'student') {
        router.push('/dashboard/student');
      } else {
        router.push('/dashboard/mentor');
      }
    } catch (err) {
      console.error('Error setting user role:', err);
      setIsCheckingRole(false);
    }
  };

  // Show loading while determining redirect
  if (loading || isCheckingRole) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-text-secondary">
              {isCheckingRole ? 'Setting up your account...' : 'Loading your dashboard...'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show role selection if no role is assigned
  if (user && !user.user_metadata?.role) {
    return (
      <div className="min-h-screen bg-background">
        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-mentora p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-text-primary mb-2">
                Welcome to Mentora!
              </h1>
              <p className="text-text-secondary">
                Please select your role to continue
              </p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => handleRoleSelection('student')}
                className="w-full p-6 border-2 border-primary rounded-xl hover:bg-primary hover:text-white transition-all duration-200 text-left group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <svg className="w-6 h-6 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-white transition-colors">I'm a Student</h3>
                    <p className="text-sm text-text-secondary group-hover:text-white/80 transition-colors">Looking for college application guidance</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleRoleSelection('mentor')}
                className="w-full p-6 border-2 border-neutral-medium rounded-xl hover:border-primary hover:bg-primary hover:text-white transition-all duration-200 text-left group"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neutral-light rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <svg className="w-6 h-6 text-text-secondary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-white transition-colors">I'm a Mentor</h3>
                    <p className="text-sm text-text-secondary group-hover:text-white/80 transition-colors">Want to help students with college applications</p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
} 