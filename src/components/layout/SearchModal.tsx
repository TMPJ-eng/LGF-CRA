'use client';

import { ArrowRight, BookOpen, Calculator, ClipboardCheck, Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { MathText } from '@/components/ui/MathText';
import { isValidSubjectId, SUBJECTS } from '@/lib/subjects';
import type { SearchIndexItem, SearchItemKind } from '@/types/content';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const KIND_LABELS: Record<SearchItemKind, string> = {
  chapter: 'Chapitres',
  heading: 'Sections de cours',
  formule: 'Formules clés',
  definition: 'Définitions',
  flashcard: 'Flashcards',
  exercice: 'Exercices',
  annale: 'Annales du Bac',
  'repere-philo': 'Repères Philo',
  'frise-histoire': 'Frise Histoire',
  'sos-premiere': 'SOS « Vu en Première »',
};

let cachedIndex: SearchIndexItem[] | null = null;

function normalizeText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  if (!isOpen) return null;
  return <SearchModalDialog onClose={onClose} />;
}

function SearchModalDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [query, setQuery] = useState('');
  const [items, setItems] = useState<SearchIndexItem[]>(() => cachedIndex ?? []);
  const [loading, setLoading] = useState(() => cachedIndex === null);
  const [loadError, setLoadError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    if (cachedIndex !== null) {
      return () => window.clearTimeout(focusTimer);
    }

    let cancelled = false;
    const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');
    fetch(`${basePath}/search-index.json`)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP error');
        return res.json() as Promise<SearchIndexItem[]>;
      })
      .then((data) => {
        if (cancelled) return;
        cachedIndex = Array.isArray(data) ? data : [];
        setItems(cachedIndex);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
        setLoading(false);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(focusTimer);
    };
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const tokens = normalizeText(trimmed).split(/\s+/).filter(Boolean);

    const scored: Array<{ item: SearchIndexItem; score: number }> = [];
    for (const item of items) {
      const titleNorm = normalizeText(item.title);
      const subtitleNorm = normalizeText(item.subtitle ?? '');
      const snippetNorm = normalizeText(item.snippet);
      const keywordsNorm = normalizeText((item.keywords ?? []).join(' '));
      const haystack = `${titleNorm} ${subtitleNorm} ${snippetNorm} ${keywordsNorm}`;

      if (!tokens.every((t) => haystack.includes(t))) continue;

      let score = 0;
      for (const t of tokens) {
        if (titleNorm.startsWith(t)) score += 6;
        else if (titleNorm.includes(t)) score += 4;
        if (keywordsNorm.includes(t)) score += 2;
        if (subtitleNorm.includes(t)) score += 1;
      }
      if (item.kind === 'chapter') score += 3;
      if (item.kind === 'formule' || item.kind === 'definition') score += 1;
      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 35).map((entry) => entry.item);
  }, [items, query]);

  const groupedResults = useMemo(() => {
    const groups = new Map<SearchItemKind, SearchIndexItem[]>();
    for (const item of results) {
      const list = groups.get(item.kind) ?? [];
      list.push(item);
      groups.set(item.kind, list);
    }
    return Array.from(groups.entries());
  }, [results]);

  const flatResults = useMemo(
    () => groupedResults.flatMap(([, groupItems]) => groupItems),
    [groupedResults]
  );

  const safeActiveIndex =
    flatResults.length > 0 && activeIndex < flatResults.length ? activeIndex : 0;

  useEffect(() => {
    const el = itemRefs.current[safeActiveIndex];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [safeActiveIndex]);

  const navigateTo = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (flatResults.length > 0) {
        setActiveIndex((prev) => (prev + 1) % flatResults.length);
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (flatResults.length > 0) {
        setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
      }
      return;
    }

    if (event.key === 'Enter' && flatResults.length > 0) {
      event.preventDefault();
      const target = flatResults[safeActiveIndex] ?? flatResults[0];
      if (target) navigateTo(target.href);
    }
  };

  let flatCursor = 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        data-testid="search-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Recherche globale"
        onKeyDown={handleKeyDown}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        style={{ boxShadow: 'var(--shadow-popover)' }}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-ink-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Rechercher un chapitre, une formule, un repère philo, une annale..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="rounded-md p-1 text-ink-muted hover:bg-subtle hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="space-y-3 p-1">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                Accès rapides
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => navigateTo('/')}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-subtle/60 p-3 text-left text-sm text-ink transition-colors hover:bg-subtle"
                >
                  <BookOpen className="h-4 w-4 text-ink-secondary" />
                  <span>Matières & Cours</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/controle/')}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-subtle/60 p-3 text-left text-sm text-ink transition-colors hover:bg-subtle"
                >
                  <ClipboardCheck className="h-4 w-4 text-ink-secondary" />
                  <span>Contrôle Blanc</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/outils/')}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-subtle/60 p-3 text-left text-sm text-ink transition-colors hover:bg-subtle"
                >
                  <Calculator className="h-4 w-4 text-ink-secondary" />
                  <span>Boîte à Outils</span>
                </button>
              </div>
              <p className="text-xs text-ink-muted">
                Astuce : tapez un nom de théorème, un repère philosophique (ex. « Légal »), une date
                d’Histoire (ex. « 1947 ») ou un nom d’annale.
              </p>
            </div>
          ) : loading ? (
            <div className="py-8 text-center text-sm text-ink-secondary">
              Chargement de l’index de recherche...
            </div>
          ) : loadError ? (
            <div className="py-8 text-center text-sm text-ink-secondary">
              Index de recherche indisponible pour le moment.
            </div>
          ) : flatResults.length === 0 ? (
            <div className="py-8 text-center text-sm text-ink-secondary">
              Aucun résultat pour « {query} ».
            </div>
          ) : (
            <div className="space-y-4">
              {groupedResults.map(([kind, groupItems]) => (
                <div key={kind}>
                  <div className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    {KIND_LABELS[kind]}
                  </div>
                  <div className="space-y-1">
                    {groupItems.map((item) => {
                      const idx = flatCursor;
                      flatCursor += 1;
                      const isActive = idx === safeActiveIndex;
                      const subjectMeta = isValidSubjectId(item.subject)
                        ? SUBJECTS[item.subject]
                        : null;

                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            itemRefs.current[idx] = el;
                          }}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(item.href)}
                          className={`flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isActive ? 'bg-subtle text-ink' : 'text-ink hover:bg-subtle/60'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`h-2 w-2 shrink-0 rounded-full ${
                                  subjectMeta ? subjectMeta.colors.dotClass : 'bg-ink-muted'
                                }`}
                              />
                              <span className="truncate text-sm font-medium text-ink">
                                <MathText text={item.title} />
                              </span>
                              {item.badge && (
                                <span className="shrink-0 rounded-md border border-border-subtle bg-canvas px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            {item.subtitle && (
                              <div className="mt-0.5 truncate pl-4 text-xs text-ink-secondary">
                                <MathText text={item.subtitle} />
                              </div>
                            )}
                            {item.snippet && item.snippet !== item.subtitle && (
                              <div className="mt-0.5 line-clamp-1 pl-4 text-xs text-ink-muted">
                                <MathText text={item.snippet} />
                              </div>
                            )}
                          </div>
                          <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-ink-muted" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle bg-subtle/40 px-4 py-2 text-[11px] text-ink-muted">
          <span>↑↓ Naviguer · Entrée Ouvrir · Échap Fermer</span>
          <span>
            {loading ? 'Chargement de l’index…' : `${items.length} entrées indexées`}
          </span>
        </div>
      </div>
    </div>
  );
}
