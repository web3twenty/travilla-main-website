'use client';

import React from 'react';
import { PromotionsPage } from '../../components/PromotionsPage';
import { useApp } from '../../context/AppContext';

export default function PromotionsRoutePage() {
  const { handleNavigate, activePage } = useApp();

  return (
    <PromotionsPage
      onNavigate={handleNavigate}
      initialPromotionId={activePage.startsWith('promotion-') ? activePage.replace('promotion-', '') : null}
    />
  );
}
