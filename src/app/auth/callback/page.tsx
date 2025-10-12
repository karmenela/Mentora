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
        const errorParam = searchParams.get('error');
        const errorDescription = searchParams.get('error_description');

        // Handle error from auth provider
        if (errorParam) {
          console.error('Auth error:', errorParam, errorDescription);
          setError(errorDescription || 'Authentication failed');
          setTimeout(() => {
            router.push('/auth');
          }, 3000);
          return;
        }

        // If no code, redirect to dashboard (user might already be authenticated)
        if (!code) {
          router.push('/dashboard');
          return;
        }

        // Exchange the authorization code for a session
        const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

        if (exchangeError) {
          console.error('Session exchange error:', exchangeError);
          setError(exchangeError.message);
          setTimeout(() => {
            router.push('/auth');
          }, 3000);
          return;
        }

        if (data?.user) {
          // Successfully authenticated, redirect to dashboard
          router.push('/dashboard');
        } else {
          setError('Authentication failed');
          setTimeout(() => {
            router.push('/auth');
          }, 3000);
        }
      } catch (err) {
        console.error('Unexpected error during auth callback:', err);
        setError('An unexpected error occurred');
        setTimeout(() => {
          router.push('/auth');
        }, 3000);
      }
    };

    handleAuthCallback();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full mx-auto p-8">
        <div className="bg-white rounded-2xl shadow-mentora p-8 text-center">
          {error ? (
            <>
              <div className="w-16 h-16 bg-error rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Authentication Failed</h2>
              <p className="text-text-secondary mb-6">{error}</p>
              <p className="text-sm text-text-secondary">Redirecting to login...</p>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Completing Authentication</h2>
              <p className="text-text-secondary mb-6">Please wait while we complete your sign-in...</p>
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

