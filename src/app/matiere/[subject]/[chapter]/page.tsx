import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';

import { getAllStaticChapterParams, getChapterData } from '@/lib/content';
import { SUBJECTS } from '@/lib/subjects';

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

  const subjectMeta = SUBJECTS[data.summary.subject];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center gap-2 text-xs text-ink-muted">
        <Link href="/" className="hover:text-ink">
          Accueil
        </Link>
        <span>/</span>
        <span>{subjectMeta.label}</span>
        <span>/</span>
        <span className="text-ink">{data.summary.frontmatter.title}</span>
      </div>

      <article className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          {data.summary.frontmatter.title}
        </h1>
        {data.summary.frontmatter.subtitle && (
          <p className="mt-2 text-sm text-ink-secondary">
            {data.summary.frontmatter.subtitle}
          </p>
        )}
        <div
          className="course-prose mt-8"
          dangerouslySetInnerHTML={{ __html: data.course.html }}
        />
      </article>
    </div>
  );
}
