'use client';

import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Download,
  History,
  Upload,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import React, { useMemo, useRef, useState } from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import { chapterKey } from '@/lib/storage';
import { SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';
import type { ChapterSummary } from '@/types/content';
import type { ChapterProgressState } from '@/types/storage';

interface HomeDashboardProps {
  chapters: ChapterSummary[];
}

function computeChapterPercent(ch: ChapterSummary, prog?: ChapterProgressState): number {
  if (!prog) return 0;
  let score = 0;
  // 25% cours lu
  if (prog.courseRead) score += 25;
  // 25% quiz (>= 12/20 = full 25, sinon proportionnel)
  if (prog.bestQuizScore !== null) {
    score += Math.min(25, Math.round((prog.bestQuizScore / 20) * 25));
  }
  // 25% flashcards maîtrisées
  if (ch.flashcardCount > 0) {
    const mastered = Object.values(prog.flashcards).filter((s) => s === 'mastered').length;
    score += Math.round((Math.min(mastered, ch.flashcardCount) / ch.flashcardCount) * 25);
  }
  // 25% exercices maîtrisés
  if (ch.exerciseCount > 0) {
    const mastered = Object.values(prog.exercises).filter((e) => e.rating === 'mastered').length;
    score += Math.round((Math.min(mastered, ch.exerciseCount) / ch.exerciseCount) * 25);
  }
  return Math.min(100, score);
}

export function HomeDashboard({ chapters }: HomeDashboardProps) {
  const { state, hydrated, exportJson, importJson } = useStorage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const lastVisitedSummary = useMemo(() => {
    if (!hydrated || !state.lastVisitedChapter) return null;
    return (
      chapters.find(
        (c) =>
          c.subject === state.lastVisitedChapter?.subject &&
          c.chapterSlug === state.lastVisitedChapter?.chapterSlug
      ) ?? null
    );
  }, [hydrated, state.lastVisitedChapter, chapters]);

  const handleExport = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bac-revision-progression-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importJson(text, 'merge');
      if (res.ok) {
        setImportMsg({
          ok: true,
          text: `Progression fusionnée (${res.chaptersCount} chapitre(s), ${res.controleCount} contrôle(s)).`,
        });
      } else {
        setImportMsg({ ok: false, text: res.error });
      }
    } catch {
      setImportMsg({ ok: false, text: 'Impossible de lire le fichier sélectionné.' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Hero */}
      <section className="mb-8 flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-2xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Terminale Générale · Spécialités Maths & Physique-Chimie
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Bac Révision — Espace de préparation
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Fiches de cours structurées, mode Formulaire Express, quiz corrigés, flashcards,
            exercices MathLive & annales officielles. Progression sauvegardée localement sans compte.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/annales/"
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Annales Bac</span>
          </Link>
          <Link
            href="/controle/"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-subtle px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-border-subtle"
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

      {/* Collaborative LGF Notice */}
      <section className="mb-8 flex items-start gap-3.5 rounded-2xl border border-border bg-subtle/50 px-5 py-4">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-ink-secondary">
          <Users className="h-4 w-4" />
        </span>
        <div className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
          <p className="font-semibold text-ink">
            Projet collaboratif — basé uniquement sur les cours de LGF
          </p>
          <p className="mt-0.5">
            Cette plateforme regroupe exclusivement les chapitres et cours suivis à LGF. Tu veux
            ajouter un nouveau chapitre, une autre matière ou compléter un cours ? Envoie-moi tes
            documents (PDF, photos de cours ou fiches) pour que je les intègre au site !
          </p>
        </div>
      </section>

      {/* Last visited chapter + local backup bar */}
      <section className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {lastVisitedSummary ? (
          <Link
            href={`/matiere/${lastVisitedSummary.subject}/${lastVisitedSummary.chapterSlug}/`}
            data-testid="resume-last-chapter"
            className="flex flex-1 items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3 shadow-xs transition-colors hover:bg-subtle/60"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle text-ink-secondary">
                <History className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
                  Reprendre la révision
                </p>
                <p className="truncate text-sm font-medium text-ink">
                  {SUBJECTS[lastVisitedSummary.subject].shortLabel} —{' '}
                  {lastVisitedSummary.frontmatter.title}
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted" />
          </Link>
        ) : (
          <div className="flex-1 text-xs text-ink-muted">
            {chapters.length} chapitre{chapters.length > 1 ? 's' : ''} disponible
            {chapters.length > 1 ? 's' : ''} · Sauvegarde locale automatique
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exporter .json</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Importer .json</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </section>

      {importMsg && (
        <div
          className={`mb-6 rounded-xl border px-4 py-2.5 text-xs ${
            importMsg.ok
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200'
          }`}
        >
          {importMsg.text}
        </div>
      )}

      {/* 4 Subjects Grid */}
      <section className="grid gap-6 md:grid-cols-2">
        {SUBJECT_ORDER.map((subjectId) => {
          const meta = SUBJECTS[subjectId];
          const subjectChapters = chapters.filter((c) => c.subject === subjectId);
          const isComingSoon = subjectId === 'philosophie' || subjectId === 'histoire';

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
                <div className="flex items-center gap-1.5">
                  {isComingSoon && (
                    <span className="rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                      Bientôt
                    </span>
                  )}
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.colors.badgeClass}`}
                  >
                    {meta.trackLabel}
                  </span>
                </div>
              </div>

              <p className="mb-4 text-sm text-ink-secondary">{meta.description}</p>

              {isComingSoon ? (
                <div className="rounded-xl border border-dashed border-border bg-subtle/50 px-4 py-3.5 text-xs leading-relaxed text-ink-muted">
                  <p className="font-medium text-ink-secondary">
                    Chapitres complets bientôt disponibles.
                  </p>
                  <p className="mt-1">
                    {subjectId === 'philosophie'
                      ? 'Les 31 repères officiels de Philosophie sont déjà consultables dans la '
                      : 'La frise chronologique d’Histoire (1929–nos jours) est déjà consultable dans la '}
                    <Link href="/outils/" className="underline hover:text-ink">
                      Boîte à Outils
                    </Link>
                    .
                  </p>
                </div>
              ) : subjectChapters.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border bg-subtle/50 px-3.5 py-3 text-xs text-ink-muted">
                  Aucun chapitre publié pour le moment.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {subjectChapters.map((ch) => {
                    const key = chapterKey(ch.subject, ch.chapterSlug);
                    const prog = hydrated ? state.chapters[key] : undefined;
                    const pct = computeChapterPercent(ch, prog);

                    return (
                      <li key={ch.chapterSlug}>
                        <Link
                          href={`/matiere/${ch.subject}/${ch.chapterSlug}/`}
                          className="group block rounded-xl border border-border-subtle bg-subtle/40 px-3.5 py-3 transition-colors hover:border-border hover:bg-subtle"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] text-ink-muted">
                                  Ch.{ch.frontmatter.chapterNumber}
                                </span>
                                <span className="truncate text-sm font-medium text-ink">
                                  {ch.frontmatter.title}
                                </span>
                                {prog?.courseRead && (
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                )}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                                <span>{ch.quizCount} QCM</span>
                                <span>·</span>
                                <span>{ch.flashcardCount} flashcards</span>
                                <span>·</span>
                                <span>{ch.exerciseCount} exos</span>
                                {prog?.bestQuizScore !== null &&
                                  prog?.bestQuizScore !== undefined && (
                                    <>
                                      <span>·</span>
                                      <span className="font-medium text-ink-secondary">
                                        Quiz {prog.bestQuizScore}/20
                                      </span>
                                    </>
                                  )}
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              <span className="font-mono text-[11px] text-ink-muted">{pct}%</span>
                              <ArrowRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5" />
                            </div>
                          </div>

                          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-border-subtle">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${meta.colors.dotClass}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
