'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';

import { useStorage } from '@/components/providers/StorageProvider';
import type { ThemePreference } from '@/types/storage';

export interface ThemeContextValue {
  theme: ThemePreference;
  resolvedTheme: 'light' | 'dark';
  hydrated: boolean;
  setTheme: (theme: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribeSystemDark(listener: () => void): () => void {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

function getSystemDarkSnapshot(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { state, hydrated, updateTheme } = useStorage();
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    () => false
  );

  const resolvedTheme: 'light' | 'dark' =
    state.theme === 'dark' ? 'dark' : state.theme === 'light' ? 'light' : systemDark ? 'dark' : 'light';

  useEffect(() => {
    if (!hydrated) return;
    const isDark = resolvedTheme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  }, [hydrated, resolvedTheme]);

  const toggleTheme = useCallback(() => {
    updateTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, updateTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: state.theme,
      resolvedTheme,
      hydrated,
      setTheme: updateTheme,
      toggleTheme,
    }),
    [state.theme, resolvedTheme, hydrated, updateTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}
