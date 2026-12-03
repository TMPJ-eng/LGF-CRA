'use client';

import { BookOpen, CheckCircle2, Clock, HelpCircle, Layers, PenTool, Zap } from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useMemo, useState } from 'react';

import { ChapterMentalTab } from '@/components/chapter/ChapterMentalTab';
import { CourseTab } from '@/components/chapter/CourseTab';
import { ExercicesTab } from '@/components/chapter/ExercicesTab';
import { FlashcardsTab } from '@/components/chapter/FlashcardsTab';
import { QuizTab } from '@/components/chapter/QuizTab';
import { useStorage } from '@/components/providers/StorageProvider';
import { getGeneratorsForChapter } from '@/lib/mental-math/registry';
import { chapterKey } from '@/lib/storage';
import { SUBJECTS } from '@/lib/subjects';
import type { ChapterData } from '@/types/content';

type TabId = 'cours' | 'de-tete' | 'quiz' | 'flashcards' | 'exercices';

interface ChapterShellProps {
  data: ChapterData;
}

export function ChapterShell({ data }: ChapterShellProps) {
  const { state, touchLastVisited } = useStorage();
  const [activeTab, setActiveTab] = useState<TabId>('cours');

  const { summary, course, quiz, flashcards, exercices } = data;
  const subjectMeta = SUBJECTS[summary.subject];
  const key = chapterKey(summary.subject, summary.chapterSlug);
  const progress = state.chapters[key];

  useEffect(() => {
    touchLastVisited(summary.subject, summary.chapterSlug);
  }, [summary.subject, summary.chapterSlug, touchLastVisited]);

  // Support deep links from SearchModal / Exos de tête (?tab=cours#anchor)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (
      tabParam === 'cours' ||
      tabParam === 'de-tete' ||
      tabParam === 'quiz' ||
      tabParam === 'flashcards' ||
      tabParam === 'exercices'
    ) {
      setActiveTab(tabParam);
    }
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && (!tabParam || tabParam === 'cours')) {
      setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    }
  }, []);

  const mentalCount = useMemo(
    () => getGeneratorsForChapter(summary.subject, summary.chapterSlug).length,
    [summary.subject, summary.chapterSlug]
  );

  const masteredCards = flashcards.cards.filter(
    (c) => progress?.flashcards?.[c.id] === 'mastered'
  ).length;
  const masteredExercises = exercices.exercices.filter(
    (e) => progress?.exercises?.[e.id]?.rating === 'mastered'
  ).length;

  const tabs: Array<{ id: TabId; label: string; count?: string; icon: React.ReactNode }> = [
    {
      id: 'cours',
      label: 'Cours & Fiche',
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: 'de-tete',
      label: 'Exos de tête',
      count: mentalCount > 0 ? `${mentalCount}` : undefined,
      icon: <Zap className="h-4 w-4" />,
    },
    {
      id: 'quiz',
      label: 'Quiz / QCM',
      count: `${summary.quizCount}`,
      icon: <HelpCircle className="h-4 w-4" />,
    },
    {
      id: 'flashcards',
      label: 'Flashcards',
      count: `${masteredCards}/${summary.flashcardCount}`,
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: 'exercices',
      label: 'Exercices & Annales',
      count: `${masteredExercises}/${summary.exerciseCount}`,
      icon: <PenTool className="h-4 w-4" />,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <Link href="/" className="transition-colors hover:text-ink">
          Accueil
        </Link>
        <span>/</span>
        <Link
          href={`/matiere/${summary.subject}/`}
          className={`transition-opacity hover:opacity-80 ${subjectMeta.colors.textClass}`}
        >
          {subjectMeta.label}
        </Link>
        <span>/</span>
        <span className="text-ink">{summary.frontmatter.title}</span>
      </nav>

      {/* Chapter header */}
      <header
        className={`mb-6 rounded-2xl border border-border border-l-2 bg-surface p-5 shadow-xs sm:p-6 ${subjectMeta.colors.accentBorderClass}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${subjectMeta.colors.badgeClass}`}
            >
              {subjectMeta.shortLabel} · Chapitre {summary.frontmatter.chapterNumber}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 text-[11px] text-ink-secondary">
              <Clock className="h-3 w-3" />
              {summary.frontmatter.estimatedMinutes} min
            </span>
            {progress?.courseRead && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Lu
              </span>
            )}
          </div>

          {progress?.bestQuizScore !== null && progress?.bestQuizScore !== undefined && (
            <span className="text-xs text-ink-secondary">
              Meilleur quiz : <strong className="text-ink">{progress.bestQuizScore}/20</strong>
            </span>
          )}
        </div>

        <h1 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {summary.frontmatter.title}
        </h1>
        {summary.frontmatter.subtitle && (
          <p className="mt-1.5 text-sm text-ink-secondary">{summary.frontmatter.subtitle}</p>
        )}

        {mentalCount > 0 && activeTab !== 'de-tete' && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('de-tete')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 transition-colors hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-950/80 sm:text-sm"
            >
              <Zap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              Faire des exos rapides de tête ({mentalCount} générateurs sans calculatrice)
            </button>
          </div>
        )}
      </header>

      {/* 4 Tabs */}
      <div
        role="tablist"
        aria-label="Sections du chapitre"
        className="mb-6 flex flex-wrap gap-1.5 rounded-xl border border-border bg-subtle/60 p-1.5"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              data-testid={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all sm:flex-none sm:px-4 sm:text-sm ${
                active
                  ? 'bg-surface text-ink shadow-xs'
                  : 'text-ink-secondary hover:bg-surface/50 hover:text-ink'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count && (
                <span className="rounded-md bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div>
        {activeTab === 'cours' && (
          <CourseTab
            subject={summary.subject}
            chapterSlug={summary.chapterSlug}
            course={course}
          />
        )}
        {activeTab === 'de-tete' && (
          <ChapterMentalTab
            subject={summary.subject}
            chapterSlug={summary.chapterSlug}
            chapterTitle={summary.frontmatter.title}
            courseToc={course.toc}
            onOpenCourse={(anchorId) => {
              setActiveTab('cours');
              if (anchorId && typeof window !== 'undefined') {
                setTimeout(() => {
                  const el = document.getElementById(anchorId);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }, 80);
              }
            }}
          />
        )}
        {activeTab === 'quiz' && (
          <QuizTab subject={summary.subject} chapterSlug={summary.chapterSlug} quiz={quiz} />
        )}
        {activeTab === 'flashcards' && (
          <FlashcardsTab
            subject={summary.subject}
            chapterSlug={summary.chapterSlug}
            flashcards={flashcards}
          />
        )}
        {activeTab === 'exercices' && (
          <ExercicesTab
            subject={summary.subject}
            chapterSlug={summary.chapterSlug}
            exercices={exercices}
            formulasHtml={data.formulasHtml}
          />
        )}
      </div>
    </div>
  );
}
