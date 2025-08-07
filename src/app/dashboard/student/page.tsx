'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import DashboardCard from '@/components/dashboard/DashboardCard';
import Button from '@/components/common/Button';
import { User, Student } from '@/types';

// Mock data for development
const mockStudentStats = {
  totalBookings: 3,
  completedSessions: 2,
  upcomingSessions: 1,
  totalSpent: 150,
};

const mockRecentBookings = [
  {
    id: '1',
    mentor_name: 'Dr. Sarah Johnson',
    specialty: 'College Applications',
    date: '2024-01-15',
    time: '14:00',
    status: 'completed',
    amount: 50,
  },
  {
    id: '2',
    mentor_name: 'Prof. Michael Chen',
    specialty: 'Essay Writing',
    date: '2024-01-20',
    time: '16:00',
    status: 'upcoming',
    amount: 60,
  },
];

export default function StudentDashboard() {
  const { user } = useAuth();
  const [studentProfile, setStudentProfile] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch student profile from Supabase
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
        return 'text-neutral-medium';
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

  if (loading) {
    return (
      <DashboardLayout title="Student Dashboard">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout 
      title="Student Dashboard" 
      subtitle={`Welcome back, ${user?.user_metadata?.first_name || 'Student'}!`}
    >
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Bookings"
          value={mockStudentStats.totalBookings}
          subtitle="All time"
          icon={<span className="text-xl">📅</span>}
          color="primary"
        />
        <DashboardCard
          title="Completed Sessions"
          value={mockStudentStats.completedSessions}
          subtitle="This month"
          icon={<span className="text-xl">✅</span>}
          color="success"
        />
        <DashboardCard
          title="Upcoming Sessions"
          value={mockStudentStats.upcomingSessions}
          subtitle="Next 7 days"
          icon={<span className="text-xl">⏰</span>}
          color="info"
        />
        <DashboardCard
          title="Total Spent"
          value={`$${mockStudentStats.totalSpent}`}
          subtitle="This month"
          icon={<span className="text-xl">💰</span>}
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
            onClick={() => window.location.href = '/mentors'}
          >
            Browse Mentors
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => window.location.href = '/ai-chatbot'}
          >
            Ask AI Counselor
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => window.location.href = '/dashboard/student/profile'}
          >
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow-mentora p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-neutral-dark">Recent Bookings</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.href = '/dashboard/student/bookings'}
          >
            View All
          </Button>
        </div>
        
        <div className="space-y-4">
          {mockRecentBookings.map((booking) => (
            <div
              key={booking.id}
              className="flex items-center justify-between p-4 border border-neutral-light rounded-lg hover:bg-neutral-offwhite transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                  {getInitials(booking.mentor_name)}
                </div>
                <div>
                  <p className="font-medium text-neutral-dark">{booking.mentor_name}</p>
                  <p className="text-sm text-neutral-medium">{booking.specialty}</p>
                  <p className="text-sm text-neutral-medium">
                    {formatDate(booking.date)} at {booking.time}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium ${getStatusColor(booking.status)}`}>
                  {getStatusText(booking.status)}
                </p>
                <p className="text-sm text-neutral-medium">${booking.amount}</p>
              </div>
            </div>
          ))}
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
            <span className="text-neutral-dark">Academic Goals</span>
            <span className="text-warning">⚠ Needs Update</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-neutral-dark">Profile Picture</span>
            <span className="text-error">✗ Missing</span>
          </div>
        </div>
        <Button
          variant="primary"
          size="sm"
          className="mt-4"
          onClick={() => window.location.href = '/dashboard/student/profile'}
        >
          Complete Profile
        </Button>
      </div>
    </DashboardLayout>
  );
} 