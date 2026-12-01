import Link from 'next/link';
import React from 'react';

export default function ControlePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Simulation d’épreuve
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Mode Contrôle / Bac Blanc
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Configurez une série chronométrée multi-chapitres avec bilan détaillé sur 20.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl border border-border bg-subtle px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-border-subtle"
          >
            Retour à l’accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
