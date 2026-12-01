import React from 'react';

import { HomeDashboard } from '@/components/home/HomeDashboard';
import { getAllChapters } from '@/lib/content';

export default async function HomePage() {
  const chapters = await getAllChapters();
  return <HomeDashboard chapters={chapters} />;
}
