'use client';

import React, { useState, useEffect } from 'react';
import { mockMentors, mockSpecialties } from '@/data/mentors';
import { Mentor, MentorFilters } from '@/types';
import { debounce } from '@/lib/utils';
import MentorCard from '@/components/mentors/MentorCard';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function StudentMentorsPage() {
  const [mentors, setMentors] = useState<Mentor[]>(mockMentors);
  const [filteredMentors, setFilteredMentors] = useState<Mentor[]>(mockMentors);
  const [filters, setFilters] = useState<MentorFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Debounced search function
  const debouncedSearch = debounce((term: string) => {
    setSearchTerm(term);
  }, 300);

  // Filter mentors based on search and filters
  useEffect(() => {
    let filtered = mentors;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(mentor => 
        mentor.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.bio?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.college_graduated?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.college_studying?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.specialties?.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Specialty filter
    if (filters.specialty) {
      filtered = filtered.filter(mentor =>
        mentor.specialties?.some(s => s.name === filters.specialty)
      );
    }

    // College filter
    if (filters.college) {
      filtered = filtered.filter(mentor =>
        mentor.college_graduated?.includes(filters.college!) ||
        mentor.college_studying?.includes(filters.college!)
      );
    }

    // Rating filter
    if (filters.minRating) {
      filtered = filtered.filter(mentor =>
        (mentor.average_rating || 0) >= filters.minRating!
      );
    }

    // Price filter
    if (filters.maxPrice) {
      filtered = filtered.filter(mentor =>
        mentor.hourly_rate_usd_cents <= filters.maxPrice! * 100
      );
    }

    setFilteredMentors(filtered);
  }, [mentors, searchTerm, filters]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e.target.value);
  };

  const handleFilterChange = (key: keyof MentorFilters, value: string | number | string[] | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleUniversityFilter = (university: string) => {
    const currentUniversities = filters.university || [];
    const newUniversities = currentUniversities.includes(university)
      ? currentUniversities.filter(u => u !== university)
      : [...currentUniversities, university];
    
    handleFilterChange('university', newUniversities.length > 0 ? newUniversities : undefined);
  };

  const handleSubjectFilter = (subject: string) => {
    const currentSubjects = filters.subject || [];
    const newSubjects = currentSubjects.includes(subject)
      ? currentSubjects.filter(s => s !== subject)
      : [...currentSubjects, subject];
    
    handleFilterChange('subject', newSubjects.length > 0 ? newSubjects : undefined);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  const hasActiveFilters = Object.keys(filters).length > 0 || searchTerm;

  // University options
  const universityOptions = [
    'Harvard',
    'MIT', 
    'Stanford',
    'Yale',
    'Princeton',
    'Oxford'
  ];

  // Subject options
  const subjectOptions = [
    'Computer Science',
    'Business',
    'Medicine',
    'Law',
    'Engineering',
    'Liberal Arts'
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Find Your Perfect <span className="text-primary">Mentor</span>
          </h1>
          <p className="text-lg text-text-secondary">
            Connect with accomplished students and graduates from top universities worldwide.
          </p>
        </div>

        <div className="flex gap-8">
          {/* Left Sidebar - Filters */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-mentora p-6 sticky top-8">
              <div className="flex items-center space-x-2 mb-6">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <h2 className="text-lg font-semibold text-text-primary">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label htmlFor="search" className="block text-sm font-medium text-text-primary mb-2">
                  Search mentors...
                </label>
                <div className="relative">
                  <input
                    id="search"
                    type="text"
                    placeholder="Search mentors..."
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-4 py-3 border border-neutral-light rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-text-primary"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* University Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-text-primary mb-3">University</h3>
                <div className="space-y-2">
                  {universityOptions.map((university) => (
                    <label key={university} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.university?.includes(university) || false}
                        onChange={() => handleUniversityFilter(university)}
                        className="w-4 h-4 text-primary bg-white border-neutral-medium rounded focus:ring-primary focus:ring-2"
                      />
                      <span className="text-sm text-text-secondary">{university}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Subject Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-text-primary mb-3">Subject</h3>
                <div className="space-y-2">
                  {subjectOptions.map((subject) => (
                    <label key={subject} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.subject?.includes(subject) || false}
                        onChange={() => handleSubjectFilter(subject)}
                        className="w-4 h-4 text-primary bg-white border-neutral-medium rounded focus:ring-primary focus:ring-2"
                      />
                      <span className="text-sm text-text-secondary">{subject}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="w-full"
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          </div>

          {/* Right Content - Mentors */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">
                  Available Mentors
                </h2>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-text-secondary">
                    {filteredMentors.filter(m => m.availability_status === 'available').length} Available
                  </span>
                  <select 
                    className="px-3 py-2 border border-neutral-light rounded-lg text-sm text-text-primary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    aria-label="Sort mentors"
                  >
                    <option>Top Rated</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Most Recent</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Mentors Grid */}
            {loading ? (
              <div className="grid md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-mentora p-6 animate-pulse">
                    <div className="flex items-start space-x-4">
                      <div className="w-20 h-20 bg-neutral-light rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-neutral-light rounded mb-2"></div>
                        <div className="h-3 bg-neutral-light rounded mb-2"></div>
                        <div className="h-3 bg-neutral-light rounded w-2/3"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredMentors.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredMentors.map((mentor) => (
                  <MentorCard key={mentor.user_id} mentor={mentor} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-neutral-light rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-12 h-12 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  No mentors found
                </h3>
                <p className="text-text-secondary mb-4">
                  Try adjusting your search criteria or filters to find more mentors.
                </p>
                <Button onClick={clearFilters}>
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
