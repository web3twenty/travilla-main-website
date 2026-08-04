'use client';

import React from 'react';
import TourOperatorDetails from '../../../components/TourOperatorDetails';
import { useApp } from '../../../context/AppContext';

export default function TourOperatorRoutePage({ params }: { params?: { id?: string } }) {
  const {
    tourOperators,
    selectedTourOperatorId,
    setSelectedTourOperatorId,
    currentUser,
    setIsAuthModalOpen,
    handleBookTourPackage,
  } = useApp();

  const activeId = params?.id || selectedTourOperatorId;
  const operator = tourOperators.find((op) => op.id === activeId) || tourOperators[0];

  return (
    <TourOperatorDetails
      operator={operator}
      currentUser={currentUser}
      onBack={() => setSelectedTourOperatorId(null)}
      onOpenAuth={() => setIsAuthModalOpen(true)}
      onAddTourBooking={handleBookTourPackage}
    />
  );
}
