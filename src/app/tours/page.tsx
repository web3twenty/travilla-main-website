'use client';

import React from 'react';
import TourExplorer from '../../components/TourExplorer';
import TourOperatorDetails from '../../components/TourOperatorDetails';
import { useApp } from '../../context/AppContext';

export default function ToursRoutePage() {
  const {
    tourOperators,
    selectedTourOperatorId,
    setSelectedTourOperatorId,
    currentUser,
    setIsAuthModalOpen,
    handleBookTourPackage,
    tourSearchTerm,
  } = useApp();

  const selectedOp = tourOperators.find((op) => op.id === selectedTourOperatorId);

  if (selectedOp) {
    return (
      <TourOperatorDetails
        operator={selectedOp}
        currentUser={currentUser}
        onBack={() => setSelectedTourOperatorId(null)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onAddTourBooking={handleBookTourPackage}
      />
    );
  }

  return (
    <TourExplorer
      operators={tourOperators}
      currentUser={currentUser}
      onOpenAuth={() => setIsAuthModalOpen(true)}
      onAddTourBooking={handleBookTourPackage}
      onSelectOperator={(opId) => setSelectedTourOperatorId(opId)}
      initialSearchTerm={tourSearchTerm}
    />
  );
}
