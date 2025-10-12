'use client';

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/common/Button';

const InfoCard: React.FC = () => {
  const { user } = useAuth();

  const getUserDisplayName = () => {
    if (!user) return 'Student';
    
    const firstName = user.user_metadata?.first_name;
    const lastName = user.user_metadata?.last_name;
    const fullName = user.user_metadata?.full_name;
    
    if (firstName && lastName) {
      return `${firstName} ${lastName}`;
    } else if (fullName) {
      return fullName;
    } else if (firstName) {
      return firstName;
    }
    
    return user.email?.split('@')[0] || 'Student';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="bg-white rounded-2xl shadow-mentora p-6">
      <div className="flex items-center space-x-4 mb-6">
        {/* Profile Picture */}
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white text-xl font-semibold">
            {user?.user_metadata?.first_name?.[0] || user?.email?.[0] || 'S'}
          </span>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-text-primary mb-1">
            {getUserDisplayName()}
          </h3>
          <div className="space-y-1">
            <p className="text-sm text-text-secondary flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {user?.email || 'student@example.com'}
            </p>
            <p className="text-sm text-text-secondary flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 (555) 123-4567
            </p>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center py-2 border-b border-neutral-light">
          <span className="text-sm text-text-secondary">Date of Birth:</span>
          <span className="text-sm text-text-primary">January 15, 2000</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-neutral-light">
          <span className="text-sm text-text-secondary">School:</span>
          <span className="text-sm text-text-primary">Lincoln High School</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-neutral-light">
          <span className="text-sm text-text-secondary">Registration Date:</span>
          <span className="text-sm text-text-primary">
            {user?.created_at ? formatDate(user.created_at) : 'Monday, January 15'}
          </span>
        </div>
      </div>

      {/* Academic Goals */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-text-primary mb-2">Academic Goals</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-1">
            <span className="text-sm text-text-secondary">Target Universities:</span>
            <span className="text-sm text-text-primary">3 selected</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-sm text-text-secondary">Major Interest:</span>
            <span className="text-sm text-text-primary">Computer Science</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-sm text-text-secondary">SAT Score:</span>
            <span className="text-sm text-text-primary">Pending</span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <Button variant="outline" size="sm" className="w-full">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Edit Profile
      </Button>
    </div>
  );
};

export default InfoCard;
