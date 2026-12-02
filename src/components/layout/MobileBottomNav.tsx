'use client';

import { Award, BookOpen, Calculator, ClipboardCheck, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Cours', icon: BookOpen, match: (p: string) => p === '/' || p.startsWith('/matiere') },
  { href: '/annales/', label: 'Annales', icon: Award, match: (p: string) => p.startsWith('/annales') },
  { href: '/controle/', label: 'Contrôle', icon: ClipboardCheck, match: (p: string) => p.startsWith('/controle') },
  { href: '/a-revoir/', label: 'À revoir', icon: RotateCcw, match: (p: string) => p.startsWith('/a-revoir') },
  { href: '/outils/', label: 'Outils', icon: Calculator, match: (p: string) => p.startsWith('/outils') },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname() || '/';

  return (
    <nav
      aria-label="Navigation mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-canvas/92 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {NAV_ITEMS.map(({ href, label, icon: Icon, match }) => {
          const active = match(pathname);
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[10px] font-medium transition-colors ${
                active ? 'text-ink' : 'text-ink-muted active:text-ink'
              }`}
            >
              <span
                className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                  active ? 'bg-subtle text-ink' : ''
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
