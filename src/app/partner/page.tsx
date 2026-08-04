'use client';

import React from 'react';
import BecomePartner from '../../components/BecomePartner';
import { useApp } from '../../context/AppContext';

export default function PartnerRoutePage() {
  const { handleSubmitApplication, handleSubmitTourApplication } = useApp();

  return (
    <BecomePartner
      onSubmitHotelApplication={handleSubmitApplication}
      onSubmitTourApplication={handleSubmitTourApplication}
    />
  );
}
