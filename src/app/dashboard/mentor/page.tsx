'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardCard from '@/components/dashboard/DashboardCard';
import Button from '@/components/common/Button';
import { User, Mentor } from '@/types';

// Mock data for development
const mockMentorStats = {
  totalEarnings: 1250,
  thisMonthEarnings: 320,
  totalSessions: 25,
  upcomingSessions: 3,
  averageRating: 4.8,
  totalStudents: 18,
};

const mockUpcomingSessions = [
  {
    id: '1',
    student_name: 'Alex Johnson',
    specialty: 'College Applications',
    date: '2024-01-22',
    time: '15:00',
    duration: 60,
    amount: 75,
  },
  {
    id: '2',
    student_name: 'Maria Garcia',
    specialty: 'Essay Writing',
    date: '2024-01-23',
    time: '14:00',
    duration: 45,
    amount: 60,
  },
  {
    id: '3',
    student_name: 'David Kim',
    specialty: 'SAT Prep',
    date: '2024-01-24',
    time: '16:00',
    duration: 90,
    amount: 90,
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

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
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

  return (
    <DashboardLayout 
      title="Mentor Dashboard" 
      subtitle={`Welcome back, ${user?.user_metadata?.first_name || 'Mentor'}!`}
    >
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Earnings"
          value={`$${mockMentorStats.totalEarnings}`}
          subtitle="All time"
          icon={<span className="text-xl">💰</span>}
          color="success"
        />
        <DashboardCard
          title="This Month"
          value={`$${mockMentorStats.thisMonthEarnings}`}
          subtitle="January 2024"
          icon={<span className="text-xl">📈</span>}
          color="primary"
        />
        <DashboardCard
          title="Total Sessions"
          value={mockMentorStats.totalSessions}
          subtitle="Completed"
          icon={<span className="text-xl">✅</span>}
          color="info"
        />
        <DashboardCard
          title="Average Rating"
          value={mockMentorStats.averageRating}
          subtitle="out of 5.0"
          icon={<span className="text-xl">⭐</span>}
          color="warning"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-mentora p-6">
        <h2 className="text-xl font-semibold text-neutral-dark mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => window.location.href = '/dashboard/mentor/availability'}
          >
            Manage Availability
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

      {/* Upcoming Sessions */}
      <div className="bg-white rounded-xl shadow-mentora p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-neutral-dark">Upcoming Sessions</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.href = '/dashboard/mentor/sessions'}
          >
            View All
          </Button>
        </div>
        
        <div className="space-y-4">
          {mockUpcomingSessions.map((session) => (
            <div
              key={session.id}
              className="flex items-center justify-between p-4 border border-neutral-light rounded-lg hover:bg-neutral-offwhite transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                  {getInitials(session.student_name)}
                </div>
                <div>
                  <p className="font-medium text-neutral-dark">{session.student_name}</p>
                  <p className="text-sm text-neutral-medium">{session.specialty}</p>
                  <p className="text-sm text-neutral-medium">
                    {formatDate(session.date)} at {formatTime(session.time)} ({session.duration} min)
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-success">${session.amount}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = `/dashboard/mentor/sessions/${session.id}`}
                >
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reviews */}
        <div className="bg-white rounded-xl shadow-mentora p-6">
          <h2 className="text-xl font-semibold text-neutral-dark mb-4">Recent Reviews</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                A
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-neutral-dark">Alex Johnson</span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < 5 ? 'text-yellow-400' : 'text-neutral-light'}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-neutral-medium">
                  "Dr. Johnson was incredibly helpful with my college application strategy. Highly recommend!"
                </p>
                <p className="text-xs text-neutral-medium mt-1">2 days ago</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                M
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-neutral-dark">Maria Garcia</span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < 4 ? 'text-yellow-400' : 'text-neutral-light'}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-neutral-medium">
                  "Great feedback on my essay structure and content. Very knowledgeable!"
                </p>
                <p className="text-xs text-neutral-medium mt-1">1 week ago</p>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Completion */}
        <div className="bg-white rounded-xl shadow-mentora p-6">
          <h2 className="text-xl font-semibold text-neutral-dark mb-4">Profile Completion</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-neutral-dark">Basic Information</span>
              <span className="text-success">✓ Complete</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-dark">Expertise Areas</span>
              <span className="text-success">✓ Complete</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-dark">Availability</span>
              <span className="text-warning">⚠ Needs Update</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-dark">Profile Picture</span>
              <span className="text-error">✗ Missing</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-dark">Verification</span>
              <span className="text-success">✓ Verified</span>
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
      </div>
    </DashboardLayout>
  );
} 