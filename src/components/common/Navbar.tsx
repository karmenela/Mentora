'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import Button from './Button';
import { useAuth } from '@/contexts/AuthContext';

interface NavbarProps {
  user?: any;
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { user, signOut } = useAuth();

  const isPublicPage = pathname === '/' || pathname.startsWith('/about') || pathname.startsWith('/contact');

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    try {
      await signOut();
      // Redirect to home page after logout
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-mentora border-b border-neutral-light sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img 
              src="/images/mentora_logo.png" 
              alt="Mentora Logo" 
              className="h-32 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {isPublicPage && (
              <>
                <Link
                  href="/"
                  className={cn(
                    "text-neutral-medium hover:text-neutral-dark transition-colors",
                    pathname === "/" && "text-primary font-medium"
                  )}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className={cn(
                    "text-neutral-medium hover:text-neutral-dark transition-colors",
                    pathname.startsWith("/about") && "text-primary font-medium"
                  )}
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className={cn(
                    "text-neutral-medium hover:text-neutral-dark transition-colors",
                    pathname.startsWith("/contact") && "text-primary font-medium"
                  )}
                >
                  Contact
                </Link>
              </>
            )}

            {/* Auth Buttons */}
            {!user ? (
              <div className="flex items-center space-x-4">
                <Link href="/auth">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth?mode=signup">
                  <Button size="sm">
                    Get Started
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link href="/dashboard">
                  <Button variant="outline" size="sm">
                    Dashboard
                  </Button>
                </Link>
                <div className="relative">
                  <button
                    onClick={handleLogout}
                    className="text-neutral-medium hover:text-neutral-dark transition-colors text-sm font-medium"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-neutral-medium hover:text-neutral-dark transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-neutral-light">
            <div className="flex flex-col space-y-4">
              {isPublicPage && (
                <>
                  <Link
                    href="/"
                    className={cn(
                      "text-neutral-medium hover:text-neutral-dark transition-colors",
                      pathname === "/" && "text-primary font-medium"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    className={cn(
                      "text-neutral-medium hover:text-neutral-dark transition-colors",
                      pathname.startsWith("/about") && "text-primary font-medium"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    href="/contact"
                    className={cn(
                      "text-neutral-medium hover:text-neutral-dark transition-colors",
                      pathname.startsWith("/contact") && "text-primary font-medium"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </>
              )}

              {/* Mobile Auth Buttons */}
              {!user ? (
                <div className="flex flex-col space-y-2 pt-4">
                  <Link href="/auth">
                    <Button variant="outline" size="sm" className="w-full">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth?mode=signup">
                    <Button size="sm" className="w-full">
                      Get Started
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-4">
                  <Link href="/dashboard">
                    <Button variant="outline" size="sm" className="w-full">
                      Dashboard
                    </Button>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-neutral-medium hover:text-neutral-dark transition-colors text-sm font-medium text-left py-2"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 