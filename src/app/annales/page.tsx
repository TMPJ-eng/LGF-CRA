import type { Metadata } from 'next';
import React from 'react';

import { AnnalesClient } from '@/components/annales/AnnalesClient';
import { getAllExercisePoolsForControle } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Annales du Bac — Bac Révision',
  description:
    'Archives officielles du Baccalauréat (APMEP & Labolycée) avec sujets complets, liens vers les originaux, formules et corrigés étape par étape.',
};

export default async function AnnalesPage() {
  const pools = await getAllExercisePoolsForControle();
  return <AnnalesClient pools={pools} />;
}
