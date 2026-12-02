'use client';

import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  ClipboardCheck,
  Download,
  History,
  Link2,
  Upload,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import { chapterKey } from '@/lib/storage';
import { SUBJECT_ORDER, SUBJECTS } from '@/lib/subjects';
import type { ChapterSummary } from '@/types/content';
import type { ChapterProgressState } from '@/types/storage';

interface HomeDashboardProps {
  chapters: ChapterSummary[];
}

export function computeChapterPercent(ch: ChapterSummary, prog?: ChapterProgressState): number {
  if (!prog) return 0;
  let score = 0;
  if (prog.courseRead) score += 25;
  if (prog.bestQuizScore !== null) {
    score += Math.min(25, Math.round((prog.bestQuizScore / 20) * 25));
  }
  if (ch.flashcardCount > 0) {
    const mastered = Object.values(prog.flashcards).filter((s) => s === 'mastered').length;
    score += Math.round((Math.min(mastered, ch.flashcardCount) / ch.flashcardCount) * 25);
  }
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

  // Auto-import progression from #sync=... link when switching devices
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (!hash.startsWith('#sync=')) return;
    const encoded = hash.slice(6);
    if (!encoded) return;
    try {
      const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
      const binary = atob(b64);
      const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
      const jsonText = new TextDecoder().decode(bytes);
      const res = importJson(jsonText, 'merge');
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      if (res.ok) {
        setImportMsg({
          ok: true,
          text: `Progression synchronisée depuis le lien (${res.chaptersCount} chapitre(s), ${res.controleCount} contrôle(s)).`,
        });
      } else {
        setImportMsg({ ok: false, text: res.error });
      }
    } catch {
      setImportMsg({ ok: false, text: 'Lien de synchronisation invalide ou corrompu.' });
    }
  }, [importJson]);

  const handleCopySyncLink = async () => {
    try {
      const json = exportJson();
      const bytes = new TextEncoder().encode(json);
      let binary = '';
      for (const b of bytes) binary += String.fromCharCode(b);
      const b64url = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const syncUrl = `${window.location.origin}${window.location.pathname}#sync=${b64url}`;
      await navigator.clipboard.writeText(syncUrl);
      setImportMsg({
        ok: true,
        text: 'Lien de synchronisation copié ! Ouvre-le sur ton téléphone ou un autre ordinateur pour récupérer ta progression.',
      });
    } catch {
      setImportMsg({
        ok: false,
        text: 'Impossible de copier le lien automatiquement. Utilise « Exporter .json ».',
      });
    }
  };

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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Hero */}
      <section className="mb-8 flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Terminale Générale
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Bac Révision
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Choisis une matière pour accéder à ses cours détaillés, quiz, flashcards et exercices,
            ou lance directement un sujet d’annale ou un contrôle blanc.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/annales/"
            className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-90"
          >
            <Award className="h-4 w-4" />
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

      {/* Step 1: Subject Picker Grid (clean, no chapter wall) */}
      <section className="mb-8">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          1. Choisir une matière
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {SUBJECT_ORDER.map((subjectId) => {
            const meta = SUBJECTS[subjectId];
            const subjectChapters = chapters.filter((c) => c.subject === subjectId);
            const isComingSoon = subjectChapters.length === 0;

            const avgPct =
              hydrated && subjectChapters.length > 0
                ? Math.round(
                    subjectChapters.reduce((sum, ch) => {
                      const prog = state.chapters[chapterKey(ch.subject, ch.chapterSlug)];
                      return sum + computeChapterPercent(ch, prog);
                    }, 0) / subjectChapters.length
                  )
                : 0;

            if (isComingSoon) {
              return (
                <div
                  key={subjectId}
                  className={`flex flex-col justify-between rounded-2xl border border-border border-l-2 bg-surface/60 p-6 opacity-80 ${meta.colors.accentBorderClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className={`h-2.5 w-2.5 rounded-full ${meta.colors.dotClass}`} />
                        <h3 className="text-lg font-semibold text-ink">{meta.label}</h3>
                      </div>
                      <span className="rounded-full border border-border bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                        Bientôt
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">{meta.description}</p>
                  </div>

                  <p className="mt-5 text-xs text-ink-muted">
                    {subjectId === 'philosophie'
                      ? 'Les 31 repères officiels sont déjà disponibles dans la '
                      : 'La frise chronologique (1929–nos jours) est déjà disponible dans la '}
                    <Link href="/outils/" className="underline hover:text-ink">
                      Boîte à Outils
                    </Link>
                    .
                  </p>
                </div>
              );
            }

            return (
              <Link
                key={subjectId}
                href={`/matiere/${subjectId}/`}
                data-testid={`subject-card-${subjectId}`}
                className={`group flex flex-col justify-between rounded-2xl border border-border border-l-2 bg-surface p-6 shadow-xs transition-all hover:border-ink-muted/60 hover:shadow-sm ${meta.colors.accentBorderClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${meta.colors.dotClass}`} />
                      <h3 className="text-lg font-semibold text-ink">{meta.label}</h3>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.colors.badgeClass}`}
                    >
                      {meta.trackLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {meta.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink-secondary">
                      <BookOpen className="h-3.5 w-3.5" />
                      {subjectChapters.length} chapitres disponibles
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-ink">
                      <span>Ouvrir ({avgPct}%)</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${meta.colors.dotClass}`}
                      style={{ width: `${avgPct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Resume last visited chapter + Backup bar */}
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
            Progression sauvegardée localement dans ton navigateur (sans compte).
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySyncLink}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>Lien synchro</span>
          </button>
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

      {/* Collaborative Notice */}
      <section className="flex items-start gap-3.5 rounded-2xl border border-border bg-subtle/50 px-5 py-4">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-ink-secondary">
          <Users className="h-4 w-4" />
        </span>
        <div className="flex-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
          <p className="font-semibold text-ink">Projet collaboratif</p>
          <p className="mt-0.5">
            Cette plateforme de révision de Terminale est un projet collaboratif ouvert. Si vous
            souhaitez participer à son enrichissement (ajout ou mise à jour de chapitres, fiches ou
            exercices), vous pouvez déposer vos documents dans l’espace partagé dédié.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href="https://drive.google.com/drive/folders/1nj068saW6RR8VIhbye6mt3HU2uiVJVz2?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-canvas transition-opacity hover:opacity-90"
            >
              <span>Déposer des cours (Google Drive)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/TMPJ-eng/LGF-CRA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink-secondary underline decoration-border underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              <span>Voir le dépôt GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
