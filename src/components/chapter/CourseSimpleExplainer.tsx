'use client';

import { ChevronDown, ChevronUp, HelpCircle, Lightbulb, Target } from 'lucide-react';
import React, { useState } from 'react';

import { MathText } from '@/components/ui/MathText';
import {
  getSimpleExplainersForChapter,
  type ExplainerVisualKind,
  type SimpleExplainerItem,
} from '@/lib/simple-explainers';
import type { SubjectId } from '@/types/content';

function MiniVisual({ kind }: { kind: ExplainerVisualKind }) {
  switch (kind) {
    case 'domino':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <rect x="14" y="18" width="12" height="36" rx="2" fill="#4F46E5" fillOpacity="0.25" stroke="#4F46E5" transform="rotate(14 20 54)" />
          <rect x="44" y="18" width="12" height="36" rx="2" fill="#4F46E5" fillOpacity="0.45" stroke="#4F46E5" transform="rotate(10 50 54)" />
          <rect x="74" y="18" width="12" height="36" rx="2" fill="#4F46E5" fillOpacity="0.7" stroke="#4F46E5" transform="rotate(6 80 54)" />
          <rect x="104" y="18" width="12" height="36" rx="2" fill="#0D9488" fillOpacity="0.3" stroke="#0D9488" />
          <path d="M126 36 L160 36" stroke="#0D9488" strokeWidth="1.8" strokeDasharray="3 2" />
          <text x="20" y="12" fontSize="8" fill="#4F46E5" fontWeight="bold">Init</text>
          <text x="72" y="12" fontSize="8" fill="#4F46E5" fontWeight="bold">k → k+1</text>
          <text x="144" y="28" fontSize="8" fill="#0D9488" fontWeight="bold">∀n</text>
        </svg>
      );
    case 'beam':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <line x1="12" y1="34" x2="62" y2="34" stroke="#E11D48" strokeWidth="3" />
          <rect x="64" y="14" width="44" height="40" rx="4" fill="#0D9488" fillOpacity="0.22" stroke="#0D9488" strokeWidth="1.4" />
          <line x1="110" y1="34" x2="165" y2="34" stroke="#E11D48" strokeOpacity="0.45" strokeWidth="1.6" />
          <text x="34" y="24" textAnchor="middle" fontSize="8" fill="#E11D48" fontWeight="bold">I₀ (fort)</text>
          <text x="86" y="37" textAnchor="middle" fontSize="8" fill="#0D9488" fontWeight="bold">c, ℓ</text>
          <text x="142" y="24" textAnchor="middle" fontSize="8" fill="#E11D48">I (atténué)</text>
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <ellipse cx="90" cy="34" rx="60" ry="22" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 2" />
          <circle cx="90" cy="34" r="7" fill="#4F46E5" fillOpacity="0.3" stroke="#4F46E5" />
          <circle cx="144" cy="24" r="4" fill="#E11D48" />
          <line x1="144" y1="24" x2="112" y2="30" stroke="#E11D48" strokeWidth="1.8" />
          <line x1="144" y1="24" x2="152" y2="44" stroke="#0D9488" strokeWidth="1.8" />
          <text x="112" y="22" fontSize="7.5" fill="#E11D48" fontWeight="bold">aN (centre)</text>
          <text x="155" y="47" fontSize="7.5" fill="#0D9488" fontWeight="bold">v</text>
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <path d="M10 34 Q 25 10, 40 34 T 70 34 T 100 34" fill="none" stroke="#4F46E5" strokeWidth="2" />
          <path d="M100 34 Q 108 12, 116 34 T 132 34 T 148 34 T 164 34" fill="none" stroke="#E11D48" strokeWidth="2" />
          <text x="52" y="58" textAnchor="middle" fontSize="7.5" fill="#4F46E5">étirée (grave)</text>
          <text x="134" y="58" textAnchor="middle" fontSize="7.5" fill="#E11D48">comprimée (aigu)</text>
        </svg>
      );
    case 'balance':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <line x1="25" y1="36" x2="155" y2="36" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="90,36 82,56 98,56" fill="#D97706" fillOpacity="0.35" stroke="#D97706" />
          <rect x="24" y="16" width="44" height="16" rx="4" fill="#4F46E5" fillOpacity="0.2" stroke="#4F46E5" />
          <text x="46" y="27" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#4F46E5">Donneur H⁺</text>
          <rect x="112" y="16" width="44" height="16" rx="4" fill="#0D9488" fillOpacity="0.2" stroke="#0D9488" />
          <text x="134" y="27" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0D9488">Capteur H⁺</text>
        </svg>
      );
    case 'decision':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <rect x="10" y="24" width="46" height="20" rx="5" fill="#4F46E5" fillOpacity="0.18" stroke="#4F46E5" />
          <text x="33" y="37" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#4F46E5">Ordre ?</text>
          <path d="M56 30 L88 18 M56 38 L88 50" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.4" />
          <rect x="90" y="8" width="80" height="18" rx="4" fill="#0D9488" fillOpacity="0.18" stroke="#0D9488" />
          <text x="130" y="20" textAnchor="middle" fontSize="7.5" fill="#0D9488" fontWeight="bold">Oui → nᵏ ou Aₙᵏ</text>
          <rect x="90" y="42" width="80" height="18" rx="4" fill="#D97706" fillOpacity="0.18" stroke="#D97706" />
          <text x="130" y="54" textAnchor="middle" fontSize="7.5" fill="#D97706" fontWeight="bold">Non → Combinaison</text>
        </svg>
      );
    case 'timeline':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <line x1="16" y1="34" x2="164" y2="34" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="34" cy="34" r="4.5" fill="#E11D48" />
          <text x="34" y="22" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#E11D48">Cause</text>
          <circle cx="90" cy="34" r="4.5" fill="#D97706" />
          <text x="90" y="22" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#D97706">Rupture</text>
          <circle cx="146" cy="34" r="4.5" fill="#0D9488" />
          <text x="146" y="22" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#0D9488">Effet</text>
        </svg>
      );
    case 'map':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <rect x="10" y="12" width="32" height="44" rx="4" fill="#D97706" fillOpacity="0.22" stroke="#D97706" />
          <text x="26" y="37" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#D97706">Côte</text>
          <rect x="44" y="18" width="32" height="38" fill="#4F46E5" fillOpacity="0.18" />
          <text x="60" y="40" textAnchor="middle" fontSize="7" fill="#4F46E5" fontWeight="bold">12 M</text>
          <rect x="78" y="18" width="52" height="38" fill="#0D9488" fillOpacity="0.18" />
          <text x="104" y="40" textAnchor="middle" fontSize="7.5" fill="#0D9488" fontWeight="bold">ZEE 200 M</text>
          <rect x="132" y="18" width="38" height="38" fill="currentColor" fillOpacity="0.08" />
          <text x="151" y="40" textAnchor="middle" fontSize="7" fill="currentColor">Haute mer</text>
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <rect x="14" y="14" width="60" height="40" rx="6" fill="#D97706" fillOpacity="0.16" stroke="#D97706" />
          <text x="44" y="37" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#D97706">Notion A</text>
          <path d="M78 34 L102 34" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="106" y="14" width="60" height="40" rx="6" fill="#4F46E5" fillOpacity="0.16" stroke="#4F46E5" />
          <text x="136" y="37" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#4F46E5">Notion B</text>
        </svg>
      );
    case 'curve':
    default:
      return (
        <svg viewBox="0 0 180 68" className="h-16 w-44 shrink-0 text-ink" aria-hidden="true">
          <line x1="18" y1="56" x2="165" y2="56" stroke="currentColor" strokeOpacity="0.35" />
          <line x1="18" y1="56" x2="18" y2="10" stroke="currentColor" strokeOpacity="0.35" />
          <path d="M22 50 Q 70 46, 95 30 T 160 14" fill="none" stroke="#4F46E5" strokeWidth="2.2" />
          <line x1="18" y1="14" x2="165" y2="14" stroke="#E11D48" strokeDasharray="3 2" strokeOpacity="0.65" />
          <text x="148" y="25" fontSize="7.5" fill="#E11D48" fontWeight="bold">limite</text>
        </svg>
      );
  }
}

function ExplainerCard({
  item,
  defaultOpen,
}: {
  item: SimpleExplainerItem;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-border-subtle bg-surface shadow-2xs">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-subtle/40"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <HelpCircle className="h-4 w-4 shrink-0 text-accent-math" />
          <span className="text-sm font-semibold text-ink">
            <MathText text={item.formulaOrNotion} />
          </span>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-ink-muted" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted" />
        )}
      </button>

      {open && (
        <div className="border-t border-border-subtle px-4 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex justify-center rounded-xl border border-border-subtle bg-subtle/40 p-2">
              <MiniVisual kind={item.visual} />
            </div>

            <div className="min-w-0 flex-1 space-y-2.5 text-xs leading-relaxed text-ink-secondary">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-ink">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  <span>En français simple (à quoi ça sert vraiment)</span>
                </p>
                <p className="mt-0.5">
                  <MathText text={item.inPlainFrench} />
                </p>
              </div>

              <div>
                <p className="flex items-center gap-1.5 font-semibold text-ink">
                  <Target className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Quand la sortir au contrôle / au Bac ?</span>
                </p>
                <p className="mt-0.5">
                  <MathText text={item.whenToUse} />
                </p>
              </div>

              <div className="rounded-lg border border-border-subtle bg-subtle/50 px-3 py-2 text-ink">
                <strong>Exemple concret : </strong>
                <MathText text={item.realExample} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function CourseSimpleExplainer({
  subject,
  chapterSlug,
}: {
  subject: SubjectId;
  chapterSlug: string;
}) {
  const items = getSimpleExplainersForChapter(subject, chapterSlug);
  if (items.length === 0) return null;

  return (
    <section
      id="comprendre-simplement"
      className="mt-8 rounded-2xl border border-indigo-500/25 bg-indigo-500/5 p-5 sm:p-6"
    >
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
        <HelpCircle className="h-4 w-4" />
        <span>Je n’ai pas compris · Explication simple & concrète</span>
      </div>
      <h3 className="text-base font-semibold text-ink">
        À quoi ça sert vraiment ? (analogies, schémas et vrais exemples)
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
        Si une formule ou une notion te paraît abstraite, clique dessus pour voir en 30 secondes
        son idée intuitive, les mots-clés qui la déclenchent au Bac et un exemple concret.
      </p>

      <div className="mt-4 space-y-2.5">
        {items.map((item, idx) => (
          <ExplainerCard key={item.id} item={item} defaultOpen={idx === 0} />
        ))}
      </div>
    </section>
  );
}
