import { ArrowRight, Calculator, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

import { getAllChapters } from '@/lib/content';
import { SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';

export default async function HomePage() {
  const chapters = await getAllChapters();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <section className="mb-10 flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Terminale Générale
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Bac Révision — Espace de préparation
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Fiches de cours structurées, quiz corrigés, flashcards, annales officielles et outils
            scientifiques pour réviser en autonomie.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/controle/"
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Contrôle Blanc</span>
          </Link>
          <Link
            href="/outils/"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-border-subtle"
          >
            <Calculator className="h-4 w-4" />
            <span>Boîte à Outils</span>
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        {SUBJECT_ORDER.map((subjectId) => {
          const meta = SUBJECTS[subjectId];
          const subjectChapters = chapters.filter((c) => c.subject === subjectId);

          return (
            <div
              key={subjectId}
              className={`rounded-2xl border border-border border-l-2 bg-surface p-6 shadow-xs ${meta.colors.accentBorderClass}`}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 rounded-full ${meta.colors.dotClass}`} />
                  <h2 className="text-lg font-semibold text-ink">{meta.label}</h2>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.colors.badgeClass}`}
                >
                  {meta.trackLabel}
                </span>
              </div>

              <p className="mb-4 text-sm text-ink-secondary">{meta.description}</p>

              {subjectChapters.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border bg-subtle/50 px-3.5 py-3 text-xs text-ink-muted">
                  Chapitres en cours d’intégration.
                </p>
              ) : (
                <ul className="space-y-2">
                  {subjectChapters.map((ch) => (
                    <li key={ch.chapterSlug}>
                      <Link
                        href={`/matiere/${ch.subject}/${ch.chapterSlug}/`}
                        className="flex items-center justify-between rounded-xl border border-border-subtle bg-subtle/40 px-3.5 py-2.5 text-sm transition-colors hover:bg-subtle"
                      >
                        <span className="font-medium text-ink">{ch.frontmatter.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
