'use client';

import { CheckCircle2, ChevronDown, ChevronUp, Sparkles, XCircle, Zap } from 'lucide-react';
import React, { useState } from 'react';

import { MathText } from '@/components/ui/MathText';
import { getQuickDrillsForChapter, type CourseQuickDrill } from '@/lib/course-quick-drills';
import type { SubjectId } from '@/types/content';

interface CourseQuickDrillsProps {
  subject: SubjectId;
  chapterSlug: string;
}

function QuickDrillCard({
  drill,
  index,
  isHumanities,
}: {
  drill: CourseQuickDrill;
  index: number;
  isHumanities: boolean;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplain, setShowExplain] = useState(false);

  const handleSelect = (idx: number) => {
    setSelected(idx);
    setShowExplain(true);
  };

  const isCorrect = selected === drill.correctIndex;

  return (
    <div className="rounded-xl border border-border-subtle bg-surface p-4 shadow-2xs sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-subtle font-mono text-[11px] font-semibold text-ink">
            {index + 1}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            <MathText text={drill.notion} />
          </span>
        </div>

        <span className="rounded-lg border border-indigo-500/25 bg-indigo-500/8 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
          {isHumanities ? 'Repère : ' : 'Formule : '}
          <MathText text={drill.formulaUsed} />
        </span>
      </div>

      <div className="mt-2.5 text-sm font-medium leading-relaxed text-ink">
        <MathText text={drill.prompt} as="div" />
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {drill.choices.map((choice, idx) => {
          const picked = selected === idx;
          const right = idx === drill.correctIndex;
          let cls =
            'border-border bg-canvas/60 text-ink hover:border-ink-muted hover:bg-subtle/60';
          if (selected !== null) {
            if (right) {
              cls = 'border-emerald-500 bg-emerald-500/10 text-ink ring-1 ring-emerald-500/30';
            } else if (picked && !right) {
              cls = 'border-rose-500 bg-rose-500/10 text-ink';
            } else {
              cls = 'border-border-subtle bg-subtle/40 text-ink-muted opacity-70';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`flex items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${cls}`}
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-[10px] font-semibold">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="min-w-0 flex-1 leading-snug">
                <MathText text={choice} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {selected !== null ? (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              isCorrect
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Exact ! Voici le détail de la méthode :</span>
              </>
            ) : (
              <>
                <XCircle className="h-3.5 w-3.5" />
                <span>Pas tout à fait — regarde comment appliquer la méthode :</span>
              </>
            )}
          </span>
        ) : (
          <span className="text-[11px] text-ink-muted">
            Choisis une réponse ou affiche directement la méthode expliquée.
          </span>
        )}

        <button
          type="button"
          onClick={() => setShowExplain((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-subtle/70 px-2.5 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
        >
          {showExplain ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              <span>Masquer l’explication</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              <span>Comment utiliser la {isHumanities ? 'notion' : 'formule'} ?</span>
            </>
          )}
        </button>
      </div>

      {showExplain && (
        <div className="mt-3 space-y-2.5 rounded-xl border border-border bg-subtle/40 p-3.5 text-xs leading-relaxed text-ink-secondary">
          <p className="font-semibold text-ink">
            Application étape par étape :
          </p>
          <ol className="list-decimal space-y-1.5 pl-4">
            {drill.howToApply.map((step, i) => (
              <li key={i}>
                <MathText text={step} />
              </li>
            ))}
          </ol>
          <div className="flex items-start gap-2 rounded-lg border border-accent-math/25 bg-accent-math/5 px-3 py-2 text-ink">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-math" />
            <span>
              <strong>Réflexe clé : </strong>
              <MathText text={drill.keyTakeaway} />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function CourseQuickDrills({ subject, chapterSlug }: CourseQuickDrillsProps) {
  const drills = getQuickDrillsForChapter(subject, chapterSlug);
  if (drills.length === 0) return null;

  const isHumanities =
    subject === 'philosophie' || subject === 'histoire' || subject === 'geographie';

  return (
    <section
      id="exos-rapides-notions"
      className="mt-8 rounded-2xl border border-border bg-subtle/40 p-5 sm:p-6"
    >
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        <Zap className="h-4 w-4 text-amber-600 dark:text-amber-400" />
        <span>Mise en pratique immédiate · {drills.length} notions clés</span>
      </div>
      <h3 className="text-base font-semibold text-ink">
        Exos rapides par notion : comment appliquer chaque{' '}
        {isHumanities ? 'repère du cours' : 'formule pas à pas'}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
        Teste-toi immédiatement sur chaque notion essentielle du chapitre : chaque micro-exercice
        détaille précisément quelle {isHumanities ? 'référence' : 'formule'} choisir, comment la
        mettre en œuvre et quel piège éviter.
      </p>

      <div className="mt-4 space-y-3.5">
        {drills.map((drill, idx) => (
          <QuickDrillCard
            key={drill.id}
            drill={drill}
            index={idx}
            isHumanities={isHumanities}
          />
        ))}
      </div>
    </section>
  );
}
