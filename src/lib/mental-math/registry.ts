import { HUMANITIES_MENTAL_GENERATORS } from '@/lib/mental-math/humanities';
import { MATHS_MENTAL_GENERATORS } from '@/lib/mental-math/maths';
import { PHYSIQUE_CHIMIE_MENTAL_GENERATORS } from '@/lib/mental-math/physique-chimie';
import { PHYSIQUE_MECA_ONDES_GENERATORS } from '@/lib/mental-math/physique-meca-ondes';
import { PREMIERE_MENTAL_GENERATORS } from '@/lib/mental-math/premiere';
import { PROBA_13_MENTAL_GENERATORS } from '@/lib/mental-math/proba-13';
import {
  createRandomRng,
  pick,
  type MentalExerciseGenerator,
  type MentalQuestion,
  type MentalRng,
} from '@/lib/mental-math/types';
import type { SubjectId } from '@/types/content';

export type {
  MentalExerciseGenerator,
  MentalInputKind,
  MentalLevel,
  MentalQuestion,
  MentalRng,
  MentalVisual,
  TreeBranchExpected,
  TreeBranchKey,
} from '@/lib/mental-math/types';
export { createRandomRng, createSeededRng } from '@/lib/mental-math/types';

/**
 * Registre modulaire centralisé de tous les générateurs "Exos de tête".
 *
 * CONVENTION D'EXTENSIBILITÉ :
 * Pour ajouter un futur chapitre au site, ajoutez au moins 2 générateurs dans le fichier
 * de la matière correspondante (maths.ts, physique-chimie.ts, humanities.ts) avec le
 * `chapterSlug` exact du dossier `content/<matiere>/<chapterSlug>/`.
 * Le chapitre apparaîtra automatiquement dans l'onglet "Exos de tête" et dans le mode "Mélange".
 */
export const MENTAL_GENERATORS: readonly MentalExerciseGenerator[] = [
  ...PROBA_13_MENTAL_GENERATORS,
  ...MATHS_MENTAL_GENERATORS,
  ...PREMIERE_MENTAL_GENERATORS,
  ...PHYSIQUE_CHIMIE_MENTAL_GENERATORS,
  ...PHYSIQUE_MECA_ONDES_GENERATORS,
  ...HUMANITIES_MENTAL_GENERATORS,
];

export interface MentalChapterDescriptor {
  subject: SubjectId;
  chapterSlug: string;
  chapterNumber: number;
  title: string;
  isVirtual?: boolean;
  generatorCount: number;
  /** Ancres exactes des sections du cours (pour pointer vers le passage précis en cas d'erreur) */
  toc?: Array<{ id: string; text: string }>;
}

/** Chapitres virtuels transversaux (ex. Rappels de Première hors chapitre Terminale unique) */
export const VIRTUAL_MENTAL_CHAPTERS: ReadonlyArray<{
  subject: SubjectId;
  chapterSlug: string;
  chapterNumber: number;
  title: string;
}> = [
  {
    subject: 'mathematiques',
    chapterSlug: 'premiere-maths',
    chapterNumber: 0,
    title: 'Rappels de Première (Dérivées, 2nd degré, Trigo, Exp, Scalaire)',
  },
];

export type MentalFilterMode =
  | { kind: 'all' }
  | { kind: 'proba-premiere' }
  | { kind: 'proba-13' }
  | { kind: 'va-premiere' }
  | { kind: 'premiere' }
  | { kind: 'subject'; subject: SubjectId }
  | { kind: 'chapter'; subject: SubjectId; chapterSlug: string }
  | { kind: 'generator'; generatorId: string };

export function getGeneratorsForFilter(filter: MentalFilterMode): MentalExerciseGenerator[] {
  switch (filter.kind) {
    case 'all':
      return [...MENTAL_GENERATORS];
    case 'proba-premiere':
      return MENTAL_GENERATORS.filter((g) => g.tags?.includes('proba-premiere'));
    case 'proba-13':
      return MENTAL_GENERATORS.filter((g) => g.tags?.includes('proba-13'));
    case 'va-premiere':
      return MENTAL_GENERATORS.filter((g) => g.tags?.includes('va-premiere'));
    case 'premiere':
      return MENTAL_GENERATORS.filter(
        (g) => g.level === 'premiere' || g.tags?.includes('premiere')
      );
    case 'subject':
      return MENTAL_GENERATORS.filter((g) => g.subject === filter.subject);
    case 'chapter':
      return MENTAL_GENERATORS.filter(
        (g) => g.subject === filter.subject && g.chapterSlug === filter.chapterSlug
      );
    case 'generator':
      return MENTAL_GENERATORS.filter((g) => g.id === filter.generatorId);
  }
}

export function getGeneratorsForChapter(
  subject: SubjectId,
  chapterSlug: string
): MentalExerciseGenerator[] {
  return MENTAL_GENERATORS.filter(
    (g) => g.subject === subject && g.chapterSlug === chapterSlug
  );
}

/**
 * Génère une question aléatoire en évitant de répéter immédiatement le même générateur
 * lorsque le pool contient plus d'un générateur.
 */
export function generateMentalQuestion(
  filter: MentalFilterMode,
  options?: { rng?: MentalRng; excludeGeneratorId?: string | null }
): MentalQuestion | null {
  const rng = options?.rng ?? createRandomRng();
  const pool = getGeneratorsForFilter(filter);
  if (pool.length === 0) return null;

  const filteredPool =
    options?.excludeGeneratorId && pool.length > 1
      ? pool.filter((g) => g.id !== options.excludeGeneratorId)
      : pool;

  const generator = pick(rng, filteredPool.length > 0 ? filteredPool : pool);
  return generator.generate(rng);
}
