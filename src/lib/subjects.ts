import type { SubjectId } from '@/types/content';

export type SubjectIconName = 'Sigma' | 'Atom' | 'Scale' | 'Landmark' | 'Globe';

export interface SubjectMeta {
  id: SubjectId;
  label: string;
  shortLabel: string;
  trackLabel: string;
  description: string;
  iconName: SubjectIconName;
  colors: {
    lightHex: string;
    darkHex: string;
    dotClass: string;
    accentBorderClass: string;
    badgeClass: string;
    textClass: string;
  };
}

export const SUBJECT_ORDER: readonly SubjectId[] = [
  'mathematiques',
  'physique-chimie',
  'philosophie',
  'histoire',
  'geographie',
] as const;

export const SUBJECTS: Record<SubjectId, SubjectMeta> = {
  mathematiques: {
    id: 'mathematiques',
    label: 'Mathématiques',
    shortLabel: 'Maths',
    trackLabel: 'Spécialité Terminale',
    description: 'Suites, géométrie dans l’espace, dénombrement, limites et loi binomiale.',
    iconName: 'Sigma',
    colors: {
      lightHex: '#4F46E5',
      darkHex: '#818CF8',
      dotClass: 'bg-indigo-600 dark:bg-indigo-400',
      accentBorderClass: 'border-l-indigo-600 dark:border-l-indigo-400',
      badgeClass:
        'bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800/60',
      textClass: 'text-indigo-600 dark:text-indigo-400',
    },
  },
  'physique-chimie': {
    id: 'physique-chimie',
    label: 'Physique-Chimie',
    shortLabel: 'Physique-Chimie',
    trackLabel: 'Spécialité Terminale',
    description: 'Acides-bases, analyses physiques/chimiques, mécanique de Newton et ondes.',
    iconName: 'Atom',
    colors: {
      lightHex: '#0D9488',
      darkHex: '#2DD4BF',
      dotClass: 'bg-teal-600 dark:bg-teal-400',
      accentBorderClass: 'border-l-teal-600 dark:border-l-teal-400',
      badgeClass:
        'bg-teal-50 text-teal-700 border-teal-200/80 dark:bg-teal-950/50 dark:text-teal-300 dark:border-teal-800/60',
      textClass: 'text-teal-600 dark:text-teal-400',
    },
  },
  philosophie: {
    id: 'philosophie',
    label: 'Philosophie',
    shortLabel: 'Philo',
    trackLabel: 'Tronc commun',
    description: 'Méthodologie Bac, conscience et liberté, bonheur, désir et repères conceptuels (cours LGF).',
    iconName: 'Scale',
    colors: {
      lightHex: '#D97706',
      darkHex: '#FBBF24',
      dotClass: 'bg-amber-600 dark:bg-amber-400',
      accentBorderClass: 'border-l-amber-600 dark:border-l-amber-400',
      badgeClass:
        'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
      textClass: 'text-amber-600 dark:text-amber-400',
    },
  },
  histoire: {
    id: 'histoire',
    label: 'Histoire',
    shortLabel: 'Histoire',
    trackLabel: 'Tronc commun',
    description: 'Crise de 1929, régimes totalitaires et Seconde Guerre mondiale.',
    iconName: 'Landmark',
    colors: {
      lightHex: '#E11D48',
      darkHex: '#FB7185',
      dotClass: 'bg-rose-600 dark:bg-rose-400',
      accentBorderClass: 'border-l-rose-600 dark:border-l-rose-400',
      badgeClass:
        'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60',
      textClass: 'text-rose-600 dark:text-rose-400',
    },
  },
  geographie: {
    id: 'geographie',
    label: 'Géographie',
    shortLabel: 'Géo',
    trackLabel: 'Tronc commun',
    description: 'Mers et océans : vecteurs de la mondialisation, appropriation, protection et liberté de circulation.',
    iconName: 'Globe',
    colors: {
      lightHex: '#0284C7',
      darkHex: '#38BDF8',
      dotClass: 'bg-sky-600 dark:bg-sky-400',
      accentBorderClass: 'border-l-sky-600 dark:border-l-sky-400',
      badgeClass:
        'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/60',
      textClass: 'text-sky-600 dark:text-sky-400',
    },
  },
};

export function isValidSubjectId(value: string): value is SubjectId {
  return (SUBJECT_ORDER as readonly string[]).includes(value);
}

export function getSubjectMeta(id: SubjectId): SubjectMeta {
  return SUBJECTS[id];
}
