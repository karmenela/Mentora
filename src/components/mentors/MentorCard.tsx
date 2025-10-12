import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mentor } from '@/types';
import { formatCurrency, getInitials, truncateText } from '@/lib/utils';
import RatingStars from '@/components/common/RatingStars';
import Button from '@/components/common/Button';

interface MentorCardProps {
  mentor: Mentor;
}

const MentorCard: React.FC<MentorCardProps> = ({ mentor }) => {
  const college = mentor.college_graduated || mentor.college_studying || 'College not specified';
  const specialties = mentor.specialties?.slice(0, 2) || [];
  
  // Get availability badge styling
  const getAvailabilityBadge = () => {
    switch (mentor.availability_status) {
      case 'available':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-white">
            Available
          </span>
        );
      case 'busy':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-text-tertiary text-white">
            Busy
          </span>
        );
      case 'away':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning text-white">
            Away
          </span>
        );
      default:
        return null;
    }
  };

  // Calculate years of experience (mock for now)
  const yearsExperience = Math.floor(Math.random() * 5) + 1;

  return (
    <div className="bg-white rounded-2xl shadow-mentora hover:shadow-mentora-lg transition-all duration-200 overflow-hidden border border-neutral-light">
      <div className="p-6">
        <div className="flex items-start space-x-4 mb-4">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            {mentor.profile_picture_url ? (
              <Image
                src={mentor.profile_picture_url}
                alt={`${mentor.first_name} ${mentor.last_name}`}
                width={80}
                height={80}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-semibold">
                  {getInitials(mentor.first_name, mentor.last_name)}
                </span>
              </div>
            )}
          </div>

          {/* Mentor Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary mb-1">
                  {mentor.first_name} {mentor.last_name}
                </h3>
                <p className="text-sm text-text-secondary mb-2">
                  {college}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary mb-1">
                  {formatCurrency(mentor.hourly_rate_usd_cents)}/hr
                </p>
                {getAvailabilityBadge()}
              </div>
            </div>

            {/* Rating and Experience */}
            <div className="flex items-center space-x-3 mb-3">
              <div className="flex items-center space-x-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(mentor.average_rating || 0)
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
                <span className="text-sm font-medium text-text-primary">
                  {mentor.average_rating?.toFixed(1) || '0.0'}
                </span>
              </div>
              <span className="text-sm text-text-secondary">
                {yearsExperience} years experience
              </span>
            </div>

            {/* Specialties */}
            {specialties.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-text-secondary mb-2">Specialty:</p>
                <div className="flex flex-wrap gap-1">
                  {specialties.map((specialty) => (
                    <span
                      key={specialty.id}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {specialty.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bio */}
        {mentor.bio && (
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">
            {truncateText(mentor.bio, 150)}
          </p>
        )}

        {/* Action Button */}
        <div className="mt-4">
          {mentor.availability_status === 'available' ? (
            <Link href={`/dashboard/student/mentors/${mentor.user_id}`}>
              <Button className="w-full">
                Book Now
              </Button>
            </Link>
          ) : (
            <Button 
              variant="outline" 
              className="w-full" 
              disabled
            >
              {mentor.availability_status === 'busy' ? 'Busy' : 'Unavailable'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MentorCard; 