import type { SubjectId } from '@/types/content';

export type ExplainerVisualKind =
  | 'domino'
  | 'beam'
  | 'orbit'
  | 'wave'
  | 'balance'
  | 'curve'
  | 'decision'
  | 'timeline'
  | 'map'
  | 'prism';

export interface SimpleExplainerItem {
  id: string;
  formulaOrNotion: string;
  visual: ExplainerVisualKind;
  inPlainFrench: string;
  whenToUse: string;
  realExample: string;
}

export type SimpleExplainersBySlug = Record<string, SimpleExplainerItem[]>;

import { SIMPLE_EXPLAINERS_HUMANITIES } from '@/lib/simple-explainers-humanities';
import { SIMPLE_EXPLAINERS_SCIENCES } from '@/lib/simple-explainers-sciences';

export function getSimpleExplainersForChapter(
  _subject: SubjectId,
  chapterSlug: string
): SimpleExplainerItem[] {
  return (
    SIMPLE_EXPLAINERS_SCIENCES[chapterSlug] ?? SIMPLE_EXPLAINERS_HUMANITIES[chapterSlug] ?? []
  );
}
