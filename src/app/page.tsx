'use client';

import Link from 'next/link';
import Image from 'next/image';
import { APP_NAME, APP_DESCRIPTION } from '@/lib/constants';
import Button from '@/components/common/Button';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  if (loading || user) {
    // Show nothing while redirecting
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lighter via-white to-primary-lighter/30">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Trusted by 10,000+ students
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl lg:text-6xl font-bold text-neutral-dark leading-tight">
                Your Future Starts With the{' '}
                <span className="text-primary-light">Right</span>{' '}
                <span className="text-primary">Mentor</span>
              </h1>

              {/* Description */}
              <p className="text-lg lg:text-xl text-neutral-medium leading-relaxed max-w-lg">
                Connect with top university students and graduates who'll guide you through every step of your college admissions journey. From essays to interviews, we've got you covered.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth">
                  <Button size="lg" className="text-lg px-8 py-4 shadow-mentora-lg">
                    Get Started →
                  </Button>
                </Link>
                <Link href="/ai-chatbot">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Meet the AI
                  </Button>
                </Link>
              </div>

              {/* Browse Mentors Link */}
              <div className="pt-4">
                <Link href="/student/mentors" className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-medium">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Browse Mentors
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-neutral-light/50">
                <div className="text-center">
                  <div className="text-2xl font-bold text-neutral-dark">4.9/5</div>
                  <div className="text-sm text-neutral-medium">Average Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-neutral-dark">500+</div>
                  <div className="text-sm text-neutral-medium">Expert Mentors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-neutral-dark">95%</div>
                  <div className="text-sm text-neutral-medium">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-mentora-lg">
                <div className="aspect-[4/3] relative">
                  <img 
                    src="/images/campus.jpg" 
                    alt="University campus with students walking toward academic buildings" 
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white border-t border-neutral-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              Why Choose {APP_NAME}?
            </h2>
            <p className="text-lg text-neutral-medium max-w-2xl mx-auto">
              We make college counseling accessible, affordable, and personalized for every student.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-8 rounded-xl bg-primary-lighter/20 border border-primary-lighter/30 shadow-mentora hover:shadow-mentora-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">
                Expert Mentors
              </h3>
              <p className="text-neutral-medium">
                Connect with college graduates and current students who've successfully navigated the application process.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-8 rounded-xl bg-primary-lighter/20 border border-primary-lighter/30 shadow-mentora hover:shadow-mentora-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">
                AI-Powered Guidance
              </h3>
              <p className="text-neutral-medium">
                Get instant answers to your college application questions with our specialized AI chatbot.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-8 rounded-xl bg-primary-lighter/20 border border-primary-lighter/30 shadow-mentora hover:shadow-mentora-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">
                Affordable Pricing
              </h3>
              <p className="text-neutral-medium">
                Quality guidance at a fraction of traditional counseling costs, starting at just $5 per session.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-neutral-offwhite border-t border-neutral-light/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
              How It Works
            </h2>
            <p className="text-lg text-neutral-medium max-w-2xl mx-auto">
              Get started in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center p-6 rounded-xl bg-white shadow-mentora hover:shadow-mentora-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">
                Sign Up & Choose Your Role
              </h3>
              <p className="text-neutral-medium">
                Create your account as a student seeking guidance or a mentor offering expertise.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center p-6 rounded-xl bg-white shadow-mentora hover:shadow-mentora-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">
                Browse & Connect
              </h3>
              <p className="text-neutral-medium">
                Students can browse mentor profiles, read reviews, and book sessions. Mentors set their availability and rates.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center p-6 rounded-xl bg-white shadow-mentora hover:shadow-mentora-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-semibold text-neutral-dark mb-2">
                Get Guidance & Grow
              </h3>
              <p className="text-neutral-medium">
                Attend your session, get personalized advice, and take confident steps toward your college goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary border-t border-primary-light/30">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your College Journey?
          </h2>
          <p className="text-xl text-primary-lighter mb-8">
            Join thousands of students who've found their path to success with {APP_NAME}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button variant="secondary" size="lg" className="text-lg px-8 py-4 shadow-mentora-lg">
                Join as Student
              </Button>
            </Link>
            <Link href="/auth">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary shadow-mentora-lg">
                Become a Mentor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-dark text-white py-12 border-t border-neutral-medium/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">{APP_NAME}</h3>
              <p className="text-neutral-light">
                {APP_DESCRIPTION}
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">For Students</h4>
              <ul className="space-y-2 text-neutral-light">
                <li><Link href="/student/mentors" className="hover:text-white transition-colors">Find Mentors</Link></li>
                <li><Link href="/ai-chatbot" className="hover:text-white transition-colors">AI Chat</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">How It Works</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">For Mentors</h4>
              <ul className="space-y-2 text-neutral-light">
                <li><Link href="/auth" className="hover:text-white transition-colors">Become a Mentor</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">Mentor Guidelines</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Support</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-neutral-light">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-medium mt-8 pt-8 text-center text-neutral-light">
            <p>&copy; 2024 {APP_NAME}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
