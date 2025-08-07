'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function AuthCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // Get the authorization code from URL parameters
        const code = searchParams.get('code');
        const error = searchParams.get('error');
        const errorDescription = searchParams.get('error_description');

        console.log('Auth callback params:', { code: !!code, error, errorDescription });

        // If no code and no error, we're not in an OAuth flow - redirect to dashboard
        if (!code && !error) {
          console.log('No OAuth parameters found, redirecting to dashboard');
          router.push('/dashboard');
          return;
        }

        if (error) {
          console.error('OAuth error:', error, errorDescription);
          setError(errorDescription || 'Authentication failed');
          setTimeout(() => {
            router.push('/dashboard');
          }, 3000);
          return;
        }

        if (!code) {
          console.error('No authorization code received');
          setError('No authorization code received');
          setTimeout(() => {
            router.push('/dashboard');
          }, 3000);
          return;
        }

        // Exchange the authorization code for a session
        const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

        console.log('Session exchange result:', { data: !!data, error: exchangeError });

        if (exchangeError) {
          console.error('Session exchange error:', exchangeError);
          setError(exchangeError.message);
          setTimeout(() => {
            router.push('/dashboard');
          }, 3000);
          return;
        }

        if (data?.user) {
          console.log('Authentication successful:', data.user);
          
          // Redirect to dashboard (which will route to appropriate role-based dashboard)
          router.push('/dashboard');
        } else {
          console.error('No user data received');
          setError('No user data received');
          setTimeout(() => {
            router.push('/dashboard');
          }, 3000);
        }
      } catch (err) {
        console.error('Unexpected error during auth callback:', err);
        setError('An unexpected error occurred');
        setTimeout(() => {
          router.push('/dashboard');
        }, 3000);
      }
    };

    handleAuthCallback();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lighter to-white flex items-center justify-center">
      <div className="max-w-md w-full mx-auto p-8">
        <div className="bg-white rounded-xl shadow-mentora p-8 text-center">
          {error ? (
            <>
              <div className="w-16 h-16 bg-error rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-neutral-dark mb-2">Authentication Failed</h2>
              <p className="text-neutral-medium mb-6">{error}</p>
              <p className="text-sm text-neutral-medium">Redirecting to dashboard...</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
              <h2 className="text-2xl font-bold text-neutral-dark mb-2">Completing Authentication</h2>
              <p className="text-neutral-medium mb-6">Please wait while we complete your sign-in...</p>
              <div className="flex justify-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
} 