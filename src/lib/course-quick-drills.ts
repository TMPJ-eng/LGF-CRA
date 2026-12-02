import type { SubjectId } from '@/types/content';

export interface CourseQuickDrill {
  id: string;
  notion: string;
  formulaUsed: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
  howToApply: string[];
  keyTakeaway: string;
}

export type QuickDrillsBySlug = Record<string, CourseQuickDrill[]>;

import { QUICK_DRILLS_HUMANITIES } from '@/lib/quick-drills-humanities';
import { QUICK_DRILLS_SCIENCES } from '@/lib/quick-drills-sciences';

export function getQuickDrillsForChapter(
  _subject: SubjectId,
  chapterSlug: string
): CourseQuickDrill[] {
  return QUICK_DRILLS_SCIENCES[chapterSlug] ?? QUICK_DRILLS_HUMANITIES[chapterSlug] ?? [];
}
