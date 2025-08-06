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

  const handleFilterChange = (key: keyof MentorFilters, value: string | number | undefined) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  const hasActiveFilters = Object.keys(filters).length > 0 || searchTerm;

  return (
    <div className="min-h-screen bg-neutral-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-dark mb-2">
            Find Your Perfect Mentor
          </h1>
          <p className="text-lg text-neutral-medium">
            Browse our network of experienced mentors and find the right guidance for your college journey.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-mentora p-6 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <Input
                id="mentor-search"
                label="Search mentors"
                placeholder="Search by name, college, specialty, or bio..."
                onChange={handleSearchChange}
                leftIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            </div>

            {/* Specialty Filter */}
            <div>
              <label htmlFor="specialty-filter" className="block text-sm font-medium text-neutral-dark mb-1">
                Specialty
              </label>
              <select
                id="specialty-filter"
                value={filters.specialty || ''}
                onChange={(e) => handleFilterChange('specialty', e.target.value || undefined)}
                className="block w-full rounded-lg border border-neutral-light px-3 py-2 text-neutral-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="">All Specialties</option>
                {mockSpecialties.map((specialty) => (
                  <option key={specialty.id} value={specialty.name}>
                    {specialty.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label htmlFor="price-filter" className="block text-sm font-medium text-neutral-dark mb-1">
                Max Price
              </label>
              <select
                id="price-filter"
                value={filters.maxPrice || ''}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                className="block w-full rounded-lg border border-neutral-light px-3 py-2 text-neutral-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="">Any Price</option>
                <option value="10">$10/hour</option>
                <option value="15">$15/hour</option>
                <option value="20">$20/hour</option>
                <option value="25">$25/hour</option>
              </select>
            </div>
          </div>

          {/* Additional Filters */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {/* Rating Filter */}
            <div>
              <label htmlFor="rating-filter" className="block text-sm font-medium text-neutral-dark mb-1">
                Minimum Rating
              </label>
              <select
                id="rating-filter"
                value={filters.minRating || ''}
                onChange={(e) => handleFilterChange('minRating', e.target.value ? Number(e.target.value) : undefined)}
                className="block w-full rounded-lg border border-neutral-light px-3 py-2 text-neutral-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="">Any Rating</option>
                <option value="4.0">4.0+ stars</option>
                <option value="4.5">4.5+ stars</option>
                <option value="4.8">4.8+ stars</option>
              </select>
            </div>

            {/* College Filter */}
            <div>
              <label htmlFor="college-filter" className="block text-sm font-medium text-neutral-dark mb-1">
                College Type
              </label>
              <select
                id="college-filter"
                value={filters.college || ''}
                onChange={(e) => handleFilterChange('college', e.target.value || undefined)}
                className="block w-full rounded-lg border border-neutral-light px-3 py-2 text-neutral-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              >
                <option value="">All Colleges</option>
                <option value="Harvard">Harvard</option>
                <option value="Stanford">Stanford</option>
                <option value="Yale">Yale</option>
                <option value="MIT">MIT</option>
                <option value="University">University</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="w-full"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-dark">
              {filteredMentors.length} mentor{filteredMentors.length !== 1 ? 's' : ''} found
            </h2>
            {hasActiveFilters && (
              <p className="text-sm text-neutral-medium">
                Showing filtered results
              </p>
            )}
          </div>
        </div>

        {/* Mentors Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-mentora p-6 animate-pulse">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-neutral-light rounded-full"></div>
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
              <MentorCard key={mentor.user_id} mentor={mentor} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-neutral-light rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-12 h-12 text-neutral-medium" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-dark mb-2">
              No mentors found
            </h3>
            <p className="text-neutral-medium mb-4">
              Try adjusting your search criteria or filters to find more mentors.
            </p>
            <Button onClick={clearFilters}>
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
} 