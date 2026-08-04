'use client';

import React from 'react';
import UserProfileDashboard from '../../components/UserProfileDashboard';
import { useApp } from '../../context/AppContext';

export default function BookingsRoutePage() {
  const {
    currentUser,
    handleUpdateProfile,
    bookings,
    handleCancelBooking,
    tourBookings,
    handleCancelTourBooking,
  } = useApp();

  return (
    <UserProfileDashboard
      currentUser={currentUser}
      onUpdateProfile={handleUpdateProfile}
      bookings={bookings}
      onCancelBooking={handleCancelBooking}
      tourBookings={tourBookings}
      onCancelTourBooking={handleCancelTourBooking}
      initialTab="bookings"
    />
  );
}
