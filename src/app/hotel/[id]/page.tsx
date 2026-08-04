'use client';

import React from 'react';
import HotelDetails from '../../../components/HotelDetails';
import { useApp } from '../../../context/AppContext';

export default function HotelDetailsRoutePage({ params }: { params?: { id?: string } }) {
  const {
    hotels,
    selectedHotelId,
    setSelectedHotelId,
    preSelectedRoomId,
    setPreSelectedRoomId,
    currentUser,
    setIsAuthModalOpen,
    handleAddBooking,
  } = useApp();

  const activeId = params?.id || selectedHotelId;
  const selectedHotel = hotels.find((h) => h.id === activeId) || hotels[0];

  return (
    <HotelDetails
      hotel={selectedHotel}
      currentUser={currentUser}
      onBack={() => {
        setSelectedHotelId(null);
        setPreSelectedRoomId(null);
      }}
      onOpenAuth={() => setIsAuthModalOpen(true)}
      onAddBooking={handleAddBooking}
      preSelectedRoomId={preSelectedRoomId}
    />
  );
}
