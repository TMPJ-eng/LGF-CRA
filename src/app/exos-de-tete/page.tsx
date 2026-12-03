import type { Metadata } from 'next';
import React from 'react';

import { MentalMathClient } from '@/components/mental/MentalMathClient';
import { getAllChapters } from '@/lib/content';
import {
  getGeneratorsForChapter,
  VIRTUAL_MENTAL_CHAPTERS,
  type MentalChapterDescriptor,
} from '@/lib/mental-math/registry';

export const metadata: Metadata = {
  title: 'Exos de tête (sans calculatrice) · Bac Révision',
  description:
    'Entraînement mental aléatoire sans calculatrice pour tous les chapitres de Terminale et les rappels de Première (probabilités conditionnelles, dérivées, physique-chimie, repères).',
};

export default async function ExosDeTetePage() {
  const realChapters = await getAllChapters();

  const descriptors: MentalChapterDescriptor[] = [
    ...VIRTUAL_MENTAL_CHAPTERS.map((v) => ({
      subject: v.subject,
      chapterSlug: v.chapterSlug,
      chapterNumber: v.chapterNumber,
      title: v.title,
      isVirtual: true,
      generatorCount: getGeneratorsForChapter(v.subject, v.chapterSlug).length,
    })),
    ...realChapters.map((ch) => ({
      subject: ch.subject,
      chapterSlug: ch.chapterSlug,
      chapterNumber: ch.frontmatter.chapterNumber,
      title: ch.frontmatter.title,
      generatorCount: getGeneratorsForChapter(ch.subject, ch.chapterSlug).length,
    })),
  ];

  return <MentalMathClient chapters={descriptors} />;
}
