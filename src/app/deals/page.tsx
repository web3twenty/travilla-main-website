'use client';

import React from 'react';
import Deals from '../../components/Deals';
import { useApp } from '../../context/AppContext';

export default function DealsRoutePage() {
  const { hotels, setPreSelectedRoomId, setSelectedHotelId, handleNavigate } = useApp();

  return (
    <Deals
      hotels={hotels}
      onSelectDeal={(hotelId, roomId) => {
        setPreSelectedRoomId(roomId);
        setSelectedHotelId(hotelId);
      }}
      onNavigate={handleNavigate}
    />
  );
}
