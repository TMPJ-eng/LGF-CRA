'use client';

import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Zap } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { computeChapterPercent } from '@/components/home/HomeDashboard';
import { useStorage } from '@/components/providers/StorageProvider';
import { chapterKey } from '@/lib/storage';
import { SUBJECTS } from '@/lib/subjects';
import type { ChapterSummary, SubjectId } from '@/types/content';

interface SubjectChaptersViewProps {
  subject: SubjectId;
  chapters: ChapterSummary[];
}

export function SubjectChaptersView({ subject, chapters }: SubjectChaptersViewProps) {
  const { state, hydrated } = useStorage();
  const meta = SUBJECTS[subject];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Changer de matière</span>
        </Link>
      </div>

      <header
        className={`mb-8 rounded-2xl border border-border border-l-2 bg-surface p-6 shadow-xs sm:p-8 ${meta.colors.accentBorderClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className={`h-2.5 w-2.5 rounded-full ${meta.colors.dotClass}`} />
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{meta.label}</h1>
          </div>
          <span
            className={`rounded-full border px-3 py-0.5 text-xs font-medium ${meta.colors.badgeClass}`}
          >
            {meta.trackLabel}
          </span>
        </div>
        <p className="mt-2 text-sm text-ink-secondary">{meta.description}</p>
      </header>

      <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        2. Choisir un chapitre ({chapters.length})
      </h2>

      {chapters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-ink-muted">
          Les chapitres de cette matière seront bientôt disponibles.
        </div>
      ) : (
        <div className="grid gap-3.5">
          {chapters.map((ch) => {
            const prog = hydrated ? state.chapters[chapterKey(ch.subject, ch.chapterSlug)] : undefined;
            const pct = computeChapterPercent(ch, prog);

            return (
              <div
                key={ch.chapterSlug}
                className="group rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all hover:border-ink-muted/60"
              >
                <Link
                  href={`/matiere/${ch.subject}/${ch.chapterSlug}/`}
                  className="block"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-subtle px-2 py-0.5 font-mono text-xs font-semibold text-ink-secondary">
                          Chapitre {ch.frontmatter.chapterNumber}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                          <Clock className="h-3 w-3" />
                          {ch.frontmatter.estimatedMinutes} min
                        </span>
                        {prog?.courseRead && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            Lu
                          </span>
                        )}
                        {prog?.bestQuizScore !== null && prog?.bestQuizScore !== undefined && (
                          <span className="rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink">
                            Record quiz : {prog.bestQuizScore}/20
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-base font-semibold text-ink group-hover:underline">
                        {ch.frontmatter.title}
                      </h3>
                      {ch.frontmatter.subtitle && (
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {ch.frontmatter.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="font-mono text-xs font-semibold text-ink-secondary">
                        {pct}%
                      </span>
                      <ArrowRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>

                <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${meta.colors.dotClass}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {/* Direct 1-click tab shortcuts */}
                <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
                  <Link
                    href={`/matiere/${ch.subject}/${ch.chapterSlug}/`}
                    className="rounded-lg border border-border bg-subtle/60 px-2.5 py-1 text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                  >
                    Cours
                  </Link>
                  <Link
                    href={`/matiere/${ch.subject}/${ch.chapterSlug}/?tab=de-tete`}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-800 transition-colors hover:bg-amber-500/20 dark:text-amber-300"
                  >
                    <Zap className="h-3 w-3" />
                    De tête
                  </Link>
                  <Link
                    href={`/matiere/${ch.subject}/${ch.chapterSlug}/?tab=quiz`}
                    className="rounded-lg border border-border bg-subtle/60 px-2.5 py-1 text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                  >
                    Quiz ({ch.quizCount})
                  </Link>
                  <Link
                    href={`/matiere/${ch.subject}/${ch.chapterSlug}/?tab=flashcards`}
                    className="rounded-lg border border-border bg-subtle/60 px-2.5 py-1 text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink"
                  >
                    Flashcards ({ch.flashcardCount})
                  </Link>
                  <Link
                    href={`/matiere/${ch.subject}/${ch.chapterSlug}/?tab=exercices`}
                    className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    Exercices ({ch.exerciseCount})
                    {ch.annaleCount > 0 ? ` · ${ch.annaleCount} annale${ch.annaleCount > 1 ? 's' : ''}` : ''}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
