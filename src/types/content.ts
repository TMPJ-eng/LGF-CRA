export type SubjectId =
  | 'mathematiques'
  | 'physique-chimie'
  | 'philosophie'
  | 'histoire'
  | 'geographie';

export type Difficulty = 'facile' | 'moyen' | 'bac';

export type SourceScope = 'lgf' | 'programme-officiel';

export type CalloutType =
  | 'definition'
  | 'theoreme'
  | 'methode'
  | 'attention'
  | 'formule'
  | 'prerequis';

export interface CourseFrontmatter {
  title: string;
  subject: SubjectId;
  chapterSlug: string;
  chapterNumber: number;
  subtitle: string;
  estimatedMinutes: number;
  sourceScope: SourceScope;
  prerequisites: string[];
  keyNotions: string[];
  sourceDocs: string[];
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface CourseCalloutEntry {
  id: string;
  type: CalloutType;
  title: string;
  bodyText: string;
  usage?: string;
  units?: string;
  trap?: string;
}

export interface CompiledCourse {
  frontmatter: CourseFrontmatter;
  html: string;
  toc: TocHeading[];
  katexErrors: string[];
  calloutCounts: Record<CalloutType, number>;
}

// --- Quiz (quiz.json) ---

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'numeric';
  notion: string;
  difficulty: Difficulty;
  prompt: string; // Markdown + KaTeX
  choices?: string[]; // Required when type === 'mcq'
  correctIndex?: number; // 0-based index for mcq
  expectedNumeric?: number; // For numeric
  expectedLatex?: string; // Optional canonical LaTeX
  evalMode?: 'numeric' | 'exact-fraction' | 'scientific';
  expectedDisplay?: string;
  tolerance?: number;
  hint?: string;
  explanation: string;
}

export interface QuizFile {
  subject: SubjectId;
  chapterSlug: string;
  questions: QuizQuestion[];
}

// --- Flashcards (flashcards.json) ---

export type FlashcardCategory =
  | 'definition'
  | 'formule'
  | 'methode'
  | 'repere'
  | 'piege';

export interface Flashcard {
  id: string;
  notion: string;
  category: FlashcardCategory;
  front: string; // Markdown + KaTeX
  back: string; // Markdown + KaTeX
  hint?: string;
  tags?: string[];
}

export interface FlashcardsFile {
  subject: SubjectId;
  chapterSlug: string;
  cards: Flashcard[];
}

// --- Exercices & Annales (exercices.json) ---

export interface AnnaleCitation {
  session: string;
  annee: number;
  centre?: string;
  titre: string;
  sourceName: string;
  sourceUrl: string;
}

export interface SolutionStep {
  title: string;
  content: string; // Markdown + KaTeX
}

export type ExerciseInputMode =
  | 'mathlive'
  | 'numeric'
  | 'mcq'
  | 'tree'
  | 'editorial'
  | 'self-eval';

export type MathEvalMode =
  | 'numeric'
  | 'exact-fraction'
  | 'symbolic'
  | 'scientific';

export type KeyboardPreset = 'maths' | 'physique' | 'proba' | 'numeric';

export type TreeBranchKey =
  | 'a'
  | 'notA'
  | 'ba'
  | 'notBA'
  | 'bNotA'
  | 'notBNotA';

export interface TreeBranchSpec {
  val: number;
  hidden: boolean;
}

export interface EditorialPlanPart {
  partie: string;
  arguments: string[];
  exemplesOuAuteurs: string[];
}

export interface EditorialGuide {
  reflexe: string;
  problematique?: string;
  planDetaille?: EditorialPlanPart[];
  notionsMobilisees?: string[];
  erreursAEviter?: string[];
  checklistAutoEval: string[];
}

export interface ExerciseQuestionPart {
  id: string;
  label: string;
  prompt: string;
  inputMode: ExerciseInputMode;
  evalMode?: MathEvalMode;
  expectedLatex?: string;
  expectedNumeric?: number;
  acceptedVariants?: string[];
  tolerance?: number;
  strictExact?: boolean;
  requireSigFigs?: number;
  unit?: string;
  keyboardPreset?: KeyboardPreset;
  symbolicVariables?: string[];
  choices?: string[];
  correctIndex?: number;
  treeConfig?: {
    events: [string, string];
    branches: Record<TreeBranchKey, TreeBranchSpec>;
  };
  editorialGuide?: EditorialGuide;
  hints: string[];
  solutionSteps: SolutionStep[];
  expectedDisplay: string;
}

export interface Exercise {
  id: string;
  title: string;
  notion: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  isAnnale: boolean;
  annale?: AnnaleCitation;
  sourceRef?: string;
  reflexeCle: string;
  context: string;
  parts: ExerciseQuestionPart[];
}

export interface ExercicesFile {
  subject: SubjectId;
  chapterSlug: string;
  exercices: Exercise[];
}

// --- Aggregated Chapter Views & Search Index ---

export interface ChapterSummary {
  subject: SubjectId;
  chapterSlug: string;
  frontmatter: CourseFrontmatter;
  quizCount: number;
  flashcardCount: number;
  exerciseCount: number;
  annaleCount: number;
}

export interface ChapterData {
  summary: ChapterSummary;
  course: CompiledCourse;
  quiz: QuizFile;
  flashcards: FlashcardsFile;
  exercices: ExercicesFile;
  formulasHtml?: string;
}

export type SearchItemKind =
  | 'chapter'
  | 'heading'
  | 'formule'
  | 'definition'
  | 'flashcard'
  | 'exercice'
  | 'annale'
  | 'repere-philo'
  | 'frise-histoire'
  | 'sos-premiere';

export interface SearchIndexItem {
  id: string;
  kind: SearchItemKind;
  subject: SubjectId | 'outils';
  title: string;
  subtitle?: string;
  snippet: string;
  keywords?: string[];
  href: string;
  badge?: string;
}
