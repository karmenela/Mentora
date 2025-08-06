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

  return (
    <div className="bg-white rounded-xl shadow-mentora hover:shadow-mentora-lg transition-shadow duration-200 overflow-hidden">
      {/* Header */}
      <div className="p-6">
        <div className="flex items-start space-x-4">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            {mentor.profile_picture_url ? (
              <Image
                src={mentor.profile_picture_url}
                alt={`${mentor.first_name} ${mentor.last_name}`}
                width={64}
                height={64}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-semibold">
                  {getInitials(mentor.first_name, mentor.last_name)}
                </span>
              </div>
            )}
          </div>

          {/* Mentor Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-dark mb-1">
                  {mentor.first_name} {mentor.last_name}
                </h3>
                <p className="text-sm text-neutral-medium mb-2">
                  {college}
                </p>
                <div className="flex items-center space-x-2 mb-2">
                  <RatingStars rating={mentor.average_rating || 0} size="sm" showValue />
                  <span className="text-xs text-neutral-medium">
                    ({mentor.average_rating ? '4.5' : 'No'} reviews)
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary">
                  {formatCurrency(mentor.hourly_rate_usd_cents)}/hr
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        {mentor.bio && (
          <p className="text-sm text-neutral-medium mt-4 line-clamp-2">
            {truncateText(mentor.bio, 120)}
          </p>
        )}

        {/* Specialties */}
        {specialties.length > 0 && (
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {specialties.map((specialty) => (
                <span
                  key={specialty.id}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-lighter text-primary"
                >
                  {specialty.name}
                </span>
              ))}
              {mentor.specialties && mentor.specialties.length > 2 && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-light text-neutral-medium">
                  +{mentor.specialties.length - 2} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-6 pb-6">
        <div className="flex space-x-3">
          <Link href={`/student/mentors/${mentor.user_id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View Profile
            </Button>
          </Link>
          <Link href={`/student/mentors/${mentor.user_id}`} className="flex-1">
            <Button size="sm" className="w-full">
              Book Session
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MentorCard; 