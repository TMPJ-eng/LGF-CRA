import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/jetbrains-mono';
import 'katex/dist/katex.min.css';
import './globals.css';

import type { Metadata } from 'next';
import React from 'react';

import { LayoutChrome } from '@/components/layout/LayoutChrome';
import { PomodoroProvider } from '@/components/providers/PomodoroProvider';
import { StorageProvider } from '@/components/providers/StorageProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

export const metadata: Metadata = {
  title: 'Bac Révision — Terminale Générale',
  description:
    'Plateforme de révision du Baccalauréat Général : Mathématiques, Physique-Chimie, Philosophie et Histoire.',
};

const ANTI_FOUC_SCRIPT = `(function(){try{var raw=localStorage.getItem('bac_revision_state_v1');var parsed=raw?JSON.parse(raw):null;var theme=parsed&&parsed.theme?parsed.theme:'system';var isDark=theme==='dark'||(theme!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',isDark);document.documentElement.style.colorScheme=isDark?'dark':'light';}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FOUC_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink antialiased">
        <StorageProvider>
          <ThemeProvider>
            <PomodoroProvider>
              <LayoutChrome>{children}</LayoutChrome>
            </PomodoroProvider>
          </ThemeProvider>
        </StorageProvider>
      </body>
    </html>
  );
}
