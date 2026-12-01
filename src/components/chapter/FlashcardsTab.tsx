'use client';

import { Check, ChevronLeft, ChevronRight, RotateCw, Shuffle } from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import { MathText } from '@/components/ui/MathText';
import { chapterKey } from '@/lib/storage';
import type { Flashcard, FlashcardsFile, SubjectId } from '@/types/content';

interface FlashcardsTabProps {
  subject: SubjectId;
  chapterSlug: string;
  flashcards: FlashcardsFile;
}

type FilterMode = 'all' | 'review' | 'mastered';

const CATEGORY_LABELS: Record<Flashcard['category'], string> = {
  definition: 'Définition',
  formule: 'Formule',
  methode: 'Méthode',
  repere: 'Repère',
  piege: 'Piège',
};

export function FlashcardsTab({ subject, chapterSlug, flashcards }: FlashcardsTabProps) {
  const { state, setFlashcardStatus } = useStorage();
  const key = chapterKey(subject, chapterSlug);
  const statuses = useMemo(
    () => state.chapters[key]?.flashcards ?? {},
    [state.chapters, key]
  );

  const [filter, setFilter] = useState<FilterMode>('all');
  const [order, setOrder] = useState<string[]>(() => flashcards.cards.map((c) => c.id));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cardById = useMemo(() => {
    const map = new Map<string, Flashcard>();
    for (const c of flashcards.cards) map.set(c.id, c);
    return map;
  }, [flashcards.cards]);

  const filteredCards = useMemo(() => {
    const ordered = order.map((id) => cardById.get(id)).filter((c): c is Flashcard => Boolean(c));
    if (filter === 'all') return ordered;
    if (filter === 'mastered') return ordered.filter((c) => statuses[c.id] === 'mastered');
    return ordered.filter((c) => statuses[c.id] !== 'mastered');
  }, [order, cardById, filter, statuses]);

  const safeIndex = filteredCards.length > 0 ? Math.min(index, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeIndex];

  const masteredCount = useMemo(
    () => flashcards.cards.filter((c) => statuses[c.id] === 'mastered').length,
    [flashcards.cards, statuses]
  );

  const goNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i + 1) % filteredCards.length);
  }, [filteredCards.length]);

  const goPrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
  }, [filteredCards.length]);

  const handleMark = useCallback(
    (status: 'review' | 'mastered') => {
      if (!currentCard) return;
      setFlashcardStatus(subject, chapterSlug, currentCard.id, status);
      setFlipped(false);
      if (filter === 'all' && filteredCards.length > 1) {
        setIndex((i) => (i + 1) % filteredCards.length);
      }
    },
    [currentCard, setFlashcardStatus, subject, chapterSlug, filter, filteredCards.length]
  );

  const handleShuffle = () => {
    const copy = [...order];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrder(copy);
    setIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'MATH-FIELD' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === '1') {
        e.preventDefault();
        handleMark('review');
      } else if (e.key === '2') {
        e.preventDefault();
        handleMark('mastered');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleMark, goNext, goPrev]);

  if (flashcards.cards.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-ink-muted">
        Aucune flashcard disponible pour ce chapitre.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Filter & stats bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', `Toutes (${flashcards.cards.length})`],
              ['review', `À revoir (${flashcards.cards.length - masteredCount})`],
              ['mastered', `Maîtrisées (${masteredCount})`],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setFilter(mode);
                setIndex(0);
                setFlipped(false);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === mode
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>Mélanger</span>
        </button>
      </div>

      {filteredCards.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-sm font-medium text-ink">
            {filter === 'review'
              ? 'Bravo ! Toutes les flashcards de ce chapitre sont maîtrisées.'
              : 'Aucune flashcard dans ce filtre.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-3 rounded-lg border border-border bg-subtle px-3 py-1.5 text-xs font-medium text-ink"
          >
            Voir toutes les cartes
          </button>
        </div>
      ) : (
        <>
          {/* Flashcard */}
          <div
            role="button"
            tabIndex={0}
            data-testid="flashcard-surface"
            onClick={() => setFlipped((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                setFlipped((v) => !v);
              }
            }}
            className="group relative flex min-h-[260px] cursor-pointer flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-xs transition-all hover:border-ink-muted/60 sm:p-8"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 font-medium text-ink-secondary">
                  {CATEGORY_LABELS[currentCard.category]}
                </span>
                <span className="text-ink-muted">{currentCard.notion}</span>
              </div>
              <span className="font-mono text-ink-muted">
                {safeIndex + 1} / {filteredCards.length}
              </span>
            </div>

            <div className="my-6 text-center">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                {flipped ? 'Réponse (verso)' : 'Question (recto)'}
              </p>
              <div className="text-base leading-relaxed text-ink sm:text-lg">
                <MathText text={flipped ? currentCard.back : currentCard.front} as="div" />
              </div>
              {!flipped && currentCard.hint && (
                <p className="mt-4 text-xs text-ink-muted">
                  Indice : <MathText text={currentCard.hint} />
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <RotateCw className="h-3 w-3" />
                Cliquer ou <kbd className="rounded border border-border bg-subtle px-1">Espace</kbd>{' '}
                pour retourner
              </span>
              {statuses[currentCard.id] && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    statuses[currentCard.id] === 'mastered'
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {statuses[currentCard.id] === 'mastered' ? 'Maîtrisé' : 'À revoir'}
                </span>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Carte précédente"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Carte suivante"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-ink-secondary hover:bg-subtle hover:text-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleMark('review')}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-500/20 dark:text-amber-300"
              >
                <kbd className="rounded bg-surface/70 px-1.5 py-0.5 font-mono text-[10px]">1</kbd>
                <span>À revoir</span>
              </button>
              <button
                type="button"
                onClick={() => handleMark('mastered')}
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                <Check className="h-3.5 w-3.5" />
                <kbd className="rounded bg-surface/70 px-1.5 py-0.5 font-mono text-[10px]">2</kbd>
                <span>Maîtrisé</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
