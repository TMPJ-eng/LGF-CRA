import Link from 'next/link';
import React from 'react';

export default function OutilsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Utilitaires & Méthodes
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Boîte à Outils</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Chiffres significatifs, unités SI, fiches SOS « Vu en Première », 31 repères de
          Philosophie, frise chronologique d’Histoire et simulateur de note du Bac.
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
