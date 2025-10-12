'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardCard from '@/components/dashboard/DashboardCard';
import Button from '@/components/common/Button';
import { User, Mentor } from '@/types';

// Mock data for development
const mockMentorStats = {
  totalSessions: 12,
  completedSessions: 10,
  upcomingSessions: 2,
  totalEarnings: 450,
  averageRating: 4.8,
};

const mockRecentSessions = [
  {
    id: '1',
    student_name: 'Alex Johnson',
    date: '2024-01-15',
    time: '14:00',
    status: 'completed',
    amount: 50,
    rating: 5,
  },
  {
    id: '2',
    student_name: 'Sarah Chen',
    date: '2024-01-20',
    time: '16:00',
    status: 'upcoming',
    amount: 60,
    rating: null,
  },
];

export default function MentorDashboard() {
  const { user } = useAuth();
  const [mentorProfile, setMentorProfile] = useState<Mentor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch mentor profile from Supabase
    // For now, use mock data
    setLoading(false);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'upcoming':
        return 'text-primary';
      case 'cancelled':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'upcoming':
        return 'Upcoming';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  // Get user's display name from various sources
  const getUserDisplayName = () => {
    if (!user) return 'Mentor';
    
    // Try to get name from user metadata (Google OAuth)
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
    
    // Fallback to email or generic name
    return user.email?.split('@')[0] || 'Mentor';
  };

  if (loading) {
    return (
      <DashboardLayout title="Mentor Dashboard">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  const displayName = getUserDisplayName();

  return (
    <DashboardLayout 
      title="Mentor Dashboard" 
      subtitle={`Welcome back, ${displayName}!`}
    >
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Sessions"
          value={mockMentorStats.totalSessions}
          subtitle="All time"
          icon={<span className="text-xl">📅</span>}
          color="primary"
        />
        <DashboardCard
          title="Completed Sessions"
          value={mockMentorStats.completedSessions}
          subtitle="This month"
          icon={<span className="text-xl">✅</span>}
          color="success"
        />
        <DashboardCard
          title="Upcoming Sessions"
          value={mockMentorStats.upcomingSessions}
          subtitle="Next 7 days"
          icon={<span className="text-xl">⏰</span>}
          color="info"
        />
        <DashboardCard
          title="Total Earnings"
          value={`$${mockMentorStats.totalEarnings}`}
          subtitle="This month"
          icon={<span className="text-xl">💰</span>}
          color="warning"
        />
      </div>

      {/* Rating Display */}
      <div className="bg-white rounded-2xl shadow-mentora p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">Your Rating</h2>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(mockMentorStats.averageRating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-lg font-semibold text-text-primary">
                {mockMentorStats.averageRating}/5.0
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-text-secondary">Based on {mockMentorStats.completedSessions} reviews</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-mentora p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => window.location.href = '/dashboard/mentor/availability'}
          >
            Set Availability
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => window.location.href = '/dashboard/mentor/profile'}
          >
            Edit Profile
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => window.location.href = '/dashboard/mentor/earnings'}
          >
            View Earnings
          </Button>
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="bg-white rounded-2xl shadow-mentora p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Recent Sessions</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.href = '/dashboard/mentor/bookings'}
          >
            View All
          </Button>
        </div>
        
        <div className="space-y-4">
          {mockRecentSessions.map((session) => (
            <div
              key={session.id}
              className="flex items-center justify-between p-4 border border-neutral-light rounded-xl hover:bg-background-secondary transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                  {getInitials(session.student_name)}
                </div>
                <div>
                  <p className="font-medium text-text-primary">{session.student_name}</p>
                  <p className="text-sm text-text-secondary">
                    {formatDate(session.date)} at {session.time}
                  </p>
                  {session.rating && (
                    <div className="flex items-center space-x-1">
                      <span className="text-sm text-text-secondary">Rating:</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-3 h-3 ${
                              i < session.rating! ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium ${getStatusColor(session.status)}`}>
                  {getStatusText(session.status)}
                </p>
                <p className="text-sm text-text-secondary">${session.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Completion */}
      <div className="bg-white rounded-2xl shadow-mentora p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Profile Completion</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-text-primary">Basic Information</span>
            <span className="text-success">✓ Complete</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-primary">Specialties</span>
            <span className="text-warning">⚠ Needs Update</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-primary">Resume</span>
            <span className="text-error">✗ Missing</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-primary">Availability</span>
            <span className="text-warning">⚠ Needs Setup</span>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          className="mt-4"
          onClick={() => window.location.href = '/dashboard/mentor/profile'}
        >
          Complete Profile
        </Button>
      </div>
    </DashboardLayout>
  );
} 