import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';

import { SubjectChaptersView } from '@/components/subject/SubjectChaptersView';
import { getChaptersBySubject } from '@/lib/content';
import { isValidSubjectId, SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ subject: string }>> {
  return SUBJECT_ORDER.map((subject) => ({ subject }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  if (!isValidSubjectId(subject)) {
    return { title: 'Matière introuvable — Bac Révision' };
  }
  const meta = SUBJECTS[subject];
  return {
    title: `${meta.label} — Bac Révision`,
    description: meta.description,
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  if (!isValidSubjectId(subject)) {
    notFound();
  }
  const chapters = await getChaptersBySubject(subject);
  return <SubjectChaptersView subject={subject} chapters={chapters} />;
}
