import type { Metadata } from 'next';
import React from 'react';

import { MentalMathClient } from '@/components/mental/MentalMathClient';
import { getAllChapters, getChapterData } from '@/lib/content';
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
  const realDescriptors = await Promise.all(
    realChapters.map(async (ch) => {
      const data = await getChapterData(ch.subject, ch.chapterSlug);
      return {
        subject: ch.subject,
        chapterSlug: ch.chapterSlug,
        chapterNumber: ch.frontmatter.chapterNumber,
        title: ch.frontmatter.title,
        generatorCount: getGeneratorsForChapter(ch.subject, ch.chapterSlug).length,
        toc: (data?.course.toc ?? []).map((h) => ({ id: h.id, text: h.text })),
      };
    })
  );

  const descriptors: MentalChapterDescriptor[] = [
    ...VIRTUAL_MENTAL_CHAPTERS.map((v) => ({
      subject: v.subject,
      chapterSlug: v.chapterSlug,
      chapterNumber: v.chapterNumber,
      title: v.title,
      isVirtual: true,
      generatorCount: getGeneratorsForChapter(v.subject, v.chapterSlug).length,
    })),
    ...realDescriptors,
  ];

  return <MentalMathClient chapters={descriptors} />;
}
