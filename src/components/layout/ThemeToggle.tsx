'use client';

import { Moon, Sun } from 'lucide-react';
import React from 'react';

import { useTheme } from '@/components/providers/ThemeProvider';

export function ThemeToggle() {
  const { resolvedTheme, hydrated, toggleTheme } = useTheme();

  const isDark = hydrated && resolvedTheme === 'dark';

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={isDark ? 'Mode clair' : 'Mode sombre'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink-secondary transition-colors hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-math"
    >
      <span suppressHydrationWarning className="flex items-center justify-center">
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </span>
    </button>
  );
}
