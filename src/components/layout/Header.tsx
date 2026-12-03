'use client';

import { BookOpen, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

import { PomodoroPopover } from '@/components/layout/PomodoroPopover';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

interface HeaderProps {
  onOpenSearch: () => void;
}

export function Header({ onOpenSearch }: HeaderProps) {
  const pathname = usePathname() || '/';

  const isCoursActive = pathname === '/' || pathname.startsWith('/matiere');
  const isMentalActive = pathname.startsWith('/exos-de-tete');
  const isAnnalesActive = pathname.startsWith('/annales');
  const isControleActive = pathname.startsWith('/controle');
  const isReviewActive = pathname.startsWith('/a-revoir');
  const isOutilsActive = pathname.startsWith('/outils');

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-85"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface shadow-2xs">
              <BookOpen className="h-3.5 w-3.5 text-ink" />
            </span>
            <span className="whitespace-nowrap">Bac Révision</span>
            <span className="hidden rounded-md border border-border-subtle bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink-secondary sm:inline-block">
              Term
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
            <Link
              href="/"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:text-sm ${
                isCoursActive
                  ? 'bg-subtle text-ink'
                  : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink'
              }`}
            >
              Cours
            </Link>
            <Link
              href="/exos-de-tete/"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:px-2.5 sm:text-sm ${
                isMentalActive
                  ? 'bg-subtle text-ink'
                  : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink'
              }`}
            >
              Exos de tête
            </Link>
            <Link
              href="/annales/"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:text-sm ${
                isAnnalesActive
                  ? 'bg-subtle text-ink'
                  : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink'
              }`}
            >
              Annales
            </Link>
            <Link
              href="/controle/"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:text-sm ${
                isControleActive
                  ? 'bg-subtle text-ink'
                  : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink'
              }`}
            >
              Contrôle
            </Link>
            <Link
              href="/a-revoir/"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:text-sm ${
                isReviewActive
                  ? 'bg-subtle text-ink'
                  : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink'
              }`}
            >
              À revoir
            </Link>
            <Link
              href="/outils/"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-2.5 sm:text-sm ${
                isOutilsActive
                  ? 'bg-subtle text-ink'
                  : 'text-ink-secondary hover:bg-subtle/60 hover:text-ink'
              }`}
            >
              Outils
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            data-testid="search-trigger"
            onClick={onOpenSearch}
            aria-label="Rechercher (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-math"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Rechercher…</span>
            <kbd className="hidden rounded border border-border-subtle bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted md:inline-flex">
              ⌘K
            </kbd>
          </button>

          <PomodoroPopover />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
