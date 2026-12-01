import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';

import { ChapterShell } from '@/components/chapter/ChapterShell';
import { getAllStaticChapterParams, getChapterData } from '@/lib/content';

export const dynamicParams = false;

const PLACEHOLDER_PARAM = { subject: '_placeholder', chapter: '_empty' } as const;

export async function generateStaticParams(): Promise<
  Array<{ subject: string; chapter: string }>
> {
  const params = getAllStaticChapterParams();
  if (params.length === 0) {
    return [PLACEHOLDER_PARAM];
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}): Promise<Metadata> {
  const { subject, chapter } = await params;
  if (subject === PLACEHOLDER_PARAM.subject && chapter === PLACEHOLDER_PARAM.chapter) {
    return { title: 'Chapitre introuvable — Bac Révision' };
  }
  const data = await getChapterData(subject, chapter);
  if (!data) {
    return { title: 'Chapitre introuvable — Bac Révision' };
  }
  return {
    title: `${data.summary.frontmatter.title} — Bac Révision`,
    description: data.summary.frontmatter.subtitle,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}) {
  const { subject, chapter } = await params;
  if (subject === PLACEHOLDER_PARAM.subject && chapter === PLACEHOLDER_PARAM.chapter) {
    notFound();
  }

  const data = await getChapterData(subject, chapter);
  if (!data) {
    notFound();
  }

  return <ChapterShell data={data} />;
}
