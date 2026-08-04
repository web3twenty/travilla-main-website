'use client';

import React from 'react';
import { BlogPage } from '../../components/Blog';
import { useApp } from '../../context/AppContext';

export default function BlogRoutePage() {
  const { handleNavigate, activePage } = useApp();

  return (
    <BlogPage
      onNavigate={handleNavigate}
      initialPostId={activePage.startsWith('blog-post-') ? activePage.replace('blog-post-', '') : null}
    />
  );
}
