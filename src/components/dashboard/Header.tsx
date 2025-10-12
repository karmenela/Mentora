'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/common/Button';

interface HeaderProps {
  title: string;
  showActions?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, showActions = true }) => {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-neutral-light px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{title}</h1>
        </div>

        <div className="flex items-center space-x-4">
          {/* System Info */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">MENTORA</span>
            <svg className="w-4 h-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Language Selector */}
          <div className="flex items-center space-x-1">
            <span className="text-sm text-text-secondary">EN</span>
            <svg className="w-4 h-4 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button 
              className="p-2 text-text-tertiary hover:text-primary transition-colors"
              aria-label="Notifications"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM12 2.251A8.25 8.25 0 003.75 10.5v1.5a4.5 4.5 0 001.5 3.375v1.875a.75.75 0 01-.75.75h-3a.75.75 0 01-.75-.75V15.375a4.5 4.5 0 001.5-3.375v-1.5A8.25 8.25 0 0112 2.251z" />
              </svg>
            </button>
            {/* Notification Badge */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">3</span>
            </div>
          </div>

          {/* User Avatar */}
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {user?.user_metadata?.first_name?.[0] || user?.email?.[0] || 'U'}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {showActions && (
        <div className="flex items-center space-x-3 mt-4">
          <Button variant="outline" size="sm">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            PRINT
          </Button>
          <Button size="sm">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            EDIT
          </Button>
        </div>
      )}
    </header>
  );
};

export default Header;
