'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import BookingCards from '@/components/dashboard/BookingCards';
import InfoCard from '@/components/dashboard/InfoCard';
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

const mockUpcomingBookings = [
  {
    id: '1',
    mentor_name: 'Dr. Sarah Johnson',
    specialty: 'College Application Strategy',
    date: '2024-06-26',
    time: '11.00-12.30',
    status: 'scheduled' as const,
    amount: 50,
  },
  {
    id: '2',
    mentor_name: 'Max Ochedowski',
    specialty: 'Essay Writing Workshop',
    date: '2024-07-27',
    time: '11.00-12.30',
    status: 'scheduled' as const,
    amount: 60,
  },
];

const mockPastBookings = [
  {
    id: '3',
    mentor_name: 'Prof. Michael Chen',
    specialty: 'Essay Writing Workshop',
    date: '2024-01-15',
    time: '14:00-15:30',
    status: 'completed' as const,
    amount: 50,
  },
  {
    id: '4',
    mentor_name: 'Dr. Lisa Wang',
    specialty: 'College Application Review',
    date: '2024-01-10',
    time: '10:00-11:30',
    status: 'completed' as const,
    amount: 45,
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


  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header title="Student Dashboard" />
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <DashboardCard
                title="Total Bookings"
                value={mockStudentStats.totalBookings}
                subtitle="All time"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                }
                color="primary"
              />
              <DashboardCard
                title="Completed Sessions"
                value={mockStudentStats.completedSessions}
                subtitle="This month"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                color="primary"
              />
              <DashboardCard
                title="Upcoming Sessions"
                value={mockStudentStats.upcomingSessions}
                subtitle="Next 7 days"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                color="secondary"
              />
              <DashboardCard
                title="Total Spent"
                value={`$${mockStudentStats.totalSpent}`}
                subtitle="This month"
                icon={
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                }
                color="secondary"
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Left Column - Bookings */}
              <div className="lg:col-span-2 space-y-6">
                {/* Upcoming Bookings */}
                <BookingCards 
                  bookings={mockUpcomingBookings}
                  title="Upcoming Bookings (2)"
                  type="upcoming"
                />
                
                {/* Past Bookings */}
                <BookingCards 
                  bookings={mockPastBookings}
                  title="Past Bookings (15)"
                  type="past"
                />
              </div>

              {/* Right Column - Info */}
              <div className="space-y-6">
                {/* Student Info */}
                <InfoCard />
              </div>
            </div>

            {/* Right Column - Profile Completion and AI */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Profile Completion */}
              <div className="bg-white rounded-2xl shadow-mentora p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Profile Completion</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-text-primary">Basic Information</span>
                    <span className="text-primary">Complete</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-primary">Academic Goals</span>
                    <span className="text-secondary">Needs Update</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-text-primary">Profile Picture</span>
                    <span className="text-text-tertiary">Missing</span>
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

              {/* AI Chatbot Button */}
              <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl shadow-mentora p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">AI College Counselor</h3>
                        <p className="text-white/90 text-sm">Get instant answers to your questions</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-white/90">24/7 available assistance</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-white/90">Essay writing guidance</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-white/90">College selection advice</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-6">
                    <Button 
                      size="lg"
                      className="bg-white text-primary hover:bg-white/90 shadow-lg"
                      onClick={() => window.location.href = '/ai-chatbot'}
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Start Chat
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 