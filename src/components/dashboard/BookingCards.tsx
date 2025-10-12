'use client';

import React, { useState } from 'react';
import Button from '@/components/common/Button';

interface Booking {
  id: string;
  mentor_name: string;
  specialty: string;
  date: string;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  amount: number;
}

interface BookingCardsProps {
  bookings: Booking[];
  title: string;
  type: 'upcoming' | 'past';
}

const BookingCards: React.FC<BookingCardsProps> = ({ bookings, title, type }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 1;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= bookings.length ? 0 : prev + itemsPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev - itemsPerView < 0 ? Math.max(0, bookings.length - itemsPerView) : prev - itemsPerView
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-primary text-white';
      case 'completed':
        return 'bg-secondary text-white';
      case 'cancelled':
        return 'bg-text-tertiary text-white';
      default:
        return 'bg-text-tertiary text-white';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'Scheduled';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  };

  if (bookings.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-mentora p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        </div>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-neutral-light rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-text-secondary">No {type} bookings</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-mentora p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        {bookings.length > itemsPerView && (
          <div className="flex space-x-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-lg border border-neutral-light hover:bg-primary/10 transition-colors"
              aria-label="Previous booking"
            >
              <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-lg border border-neutral-light hover:bg-primary/10 transition-colors"
              aria-label="Next booking"
            >
              <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {bookings.map((booking) => (
            <div key={booking.id} className="w-full flex-shrink-0">
              <div className="border border-neutral-light rounded-xl p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium text-text-primary">
                        {booking.time}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary mb-1">
                      {formatDate(booking.date)}
                    </p>
                    <p className="font-medium text-text-primary mb-1">
                      {booking.specialty}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {booking.mentor_name}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusText(booking.status)}
                    </span>
                    <p className="text-sm text-text-secondary mt-2">
                      ${booking.amount}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide Indicators */}
      {bookings.length > itemsPerView && (
        <div className="flex justify-center space-x-2 mt-4">
          {Array.from({ length: Math.ceil(bookings.length / itemsPerView) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * itemsPerView)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === Math.floor(currentIndex / itemsPerView)
                  ? 'bg-primary'
                  : 'bg-neutral-light'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingCards;
