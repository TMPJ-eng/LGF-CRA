import type { Metadata } from 'next';
import React from 'react';

import { ReviewClient } from '@/components/review/ReviewClient';
import { getAllReviewPools } from '@/lib/content';

export const metadata: Metadata = {
  title: 'À revoir & Mes erreurs — Bac Révision',
  description:
    'Centralise toutes les flashcards à revoir, exercices non maîtrisés et quiz sous 14/20 à travers toutes les matières de Terminale.',
};

export default async function ReviewPage() {
  const pools = await getAllReviewPools();
  return <ReviewClient pools={pools} />;
}
