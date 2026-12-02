import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/jetbrains-mono';
import 'katex/dist/katex.min.css';
import './globals.css';

import type { Metadata, Viewport } from 'next';
import React from 'react';

import { LayoutChrome } from '@/components/layout/LayoutChrome';
import { PomodoroProvider } from '@/components/providers/PomodoroProvider';
import { StorageProvider } from '@/components/providers/StorageProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F7' },
    { media: '(prefers-color-scheme: dark)', color: '#13161D' },
  ],
};

export const metadata: Metadata = {
  title: 'Bac Révision — Terminale Générale',
  description:
    'Plateforme de révision du Baccalauréat Général : Mathématiques, Physique-Chimie, Philosophie, Histoire et Géographie.',
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Bac Révision',
  },
  icons: {
    icon: `${basePath}/icon.svg`,
    apple: `${basePath}/icon.svg`,
  },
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
