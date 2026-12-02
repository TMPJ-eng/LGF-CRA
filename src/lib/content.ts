import fs from 'node:fs';
import path from 'node:path';

import { compileCourseMarkdown, parseCourseFrontmatter } from '@/lib/markdown';
import { isValidSubjectId, SUBJECT_ORDER } from '@/lib/subjects';
import type {
  ChapterData,
  ChapterSummary,
  Exercise,
  ExercicesFile,
  FlashcardsFile,
  QuizFile,
  QuizQuestion,
  SubjectId,
} from '@/types/content';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export async function extractChapterFormulasHtml(rawMd: string): Promise<string> {
  const blocks = rawMd.match(/:::formule[\s\S]*?\n:::/g);
  if (!blocks || blocks.length === 0) return '';
  const compiled = await compileCourseMarkdown(blocks.join('\n\n'));
  return compiled.html;
}

function readJsonSafe<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getAllStaticChapterParams(): Array<{ subject: SubjectId; chapter: string }> {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  const params: Array<{ subject: SubjectId; chapter: string }> = [];

  for (const subject of SUBJECT_ORDER) {
    const subjectDir = path.join(CONTENT_DIR, subject);
    if (!fs.existsSync(subjectDir)) continue;

    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(subjectDir, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const coursPath = path.join(subjectDir, entry.name, 'cours.md');
      if (fs.existsSync(coursPath)) {
        params.push({ subject, chapter: entry.name });
      }
    }
  }

  return params;
}

export async function getAllChapters(): Promise<ChapterSummary[]> {
  const params = getAllStaticChapterParams();
  const summaries: ChapterSummary[] = [];

  for (const { subject, chapter } of params) {
    const chapterDir = path.join(CONTENT_DIR, subject, chapter);
    const rawMd = fs.readFileSync(path.join(chapterDir, 'cours.md'), 'utf8');
    const { frontmatter } = parseCourseFrontmatter(rawMd);

    const quiz = readJsonSafe<QuizFile>(path.join(chapterDir, 'quiz.json'), {
      subject,
      chapterSlug: chapter,
      questions: [],
    });
    const flashcards = readJsonSafe<FlashcardsFile>(path.join(chapterDir, 'flashcards.json'), {
      subject,
      chapterSlug: chapter,
      cards: [],
    });
    const exercices = readJsonSafe<ExercicesFile>(path.join(chapterDir, 'exercices.json'), {
      subject,
      chapterSlug: chapter,
      exercices: [],
    });

    summaries.push({
      subject,
      chapterSlug: chapter,
      frontmatter: {
        ...frontmatter,
        subject,
        chapterSlug: frontmatter.chapterSlug || chapter,
      },
      quizCount: Array.isArray(quiz.questions) ? quiz.questions.length : 0,
      flashcardCount: Array.isArray(flashcards.cards) ? flashcards.cards.length : 0,
      exerciseCount: Array.isArray(exercices.exercices) ? exercices.exercices.length : 0,
      annaleCount: Array.isArray(exercices.exercices)
        ? exercices.exercices.filter((ex) => ex.isAnnale).length
        : 0,
    });
  }

  summaries.sort((a, b) => {
    const subjDiff = SUBJECT_ORDER.indexOf(a.subject) - SUBJECT_ORDER.indexOf(b.subject);
    if (subjDiff !== 0) return subjDiff;
    const numDiff = a.frontmatter.chapterNumber - b.frontmatter.chapterNumber;
    if (numDiff !== 0) return numDiff;
    return a.chapterSlug.localeCompare(b.chapterSlug);
  });

  return summaries;
}

export async function getChaptersBySubject(subject: SubjectId): Promise<ChapterSummary[]> {
  const all = await getAllChapters();
  return all.filter((ch) => ch.subject === subject);
}

export async function getChapterData(
  subject: string,
  chapterSlug: string
): Promise<ChapterData | null> {
  if (!isValidSubjectId(subject)) return null;
  if (!chapterSlug || chapterSlug.includes('..') || chapterSlug.includes('/')) {
    return null;
  }

  const chapterDir = path.join(CONTENT_DIR, subject, chapterSlug);
  const coursPath = path.join(chapterDir, 'cours.md');
  if (!fs.existsSync(coursPath)) return null;

  const rawMd = fs.readFileSync(coursPath, 'utf8');
  const course = await compileCourseMarkdown(rawMd);
  const formulasHtml = await extractChapterFormulasHtml(rawMd);

  const quiz = readJsonSafe<QuizFile>(path.join(chapterDir, 'quiz.json'), {
    subject,
    chapterSlug,
    questions: [],
  });
  const flashcards = readJsonSafe<FlashcardsFile>(path.join(chapterDir, 'flashcards.json'), {
    subject,
    chapterSlug,
    cards: [],
  });
  const exercices = readJsonSafe<ExercicesFile>(path.join(chapterDir, 'exercices.json'), {
    subject,
    chapterSlug,
    exercices: [],
  });

  const summary: ChapterSummary = {
    subject,
    chapterSlug,
    frontmatter: {
      ...course.frontmatter,
      subject,
      chapterSlug: course.frontmatter.chapterSlug || chapterSlug,
    },
    quizCount: Array.isArray(quiz.questions) ? quiz.questions.length : 0,
    flashcardCount: Array.isArray(flashcards.cards) ? flashcards.cards.length : 0,
    exerciseCount: Array.isArray(exercices.exercices) ? exercices.exercices.length : 0,
    annaleCount: Array.isArray(exercices.exercices)
      ? exercices.exercices.filter((ex) => ex.isAnnale).length
      : 0,
  };

  return {
    summary,
    course,
    quiz,
    flashcards,
    exercices,
    formulasHtml,
  };
}

export async function getAllQuizPoolsForControle(): Promise<
  Array<{
    subject: SubjectId;
    chapterSlug: string;
    chapterNumber: number;
    chapterTitle: string;
    questions: QuizQuestion[];
  }>
> {
  const chapters = await getAllChapters();
  const pools: Array<{
    subject: SubjectId;
    chapterSlug: string;
    chapterNumber: number;
    chapterTitle: string;
    questions: QuizQuestion[];
  }> = [];

  for (const ch of chapters) {
    const quizPath = path.join(CONTENT_DIR, ch.subject, ch.chapterSlug, 'quiz.json');
    const quiz = readJsonSafe<QuizFile>(quizPath, {
      subject: ch.subject,
      chapterSlug: ch.chapterSlug,
      questions: [],
    });
    if (Array.isArray(quiz.questions) && quiz.questions.length > 0) {
      pools.push({
        subject: ch.subject,
        chapterSlug: ch.chapterSlug,
        chapterNumber: ch.frontmatter.chapterNumber,
        chapterTitle: ch.frontmatter.title,
        questions: quiz.questions,
      });
    }
  }

  return pools;
}

export interface ControleExercisePool {
  subject: SubjectId;
  chapterSlug: string;
  chapterNumber: number;
  chapterTitle: string;
  formulasHtml: string;
  exercices: Exercise[];
}

export async function getAllExercisePoolsForControle(): Promise<ControleExercisePool[]> {
  const chapters = await getAllChapters();
  const pools: ControleExercisePool[] = [];

  for (const ch of chapters) {
    const chapterDir = path.join(CONTENT_DIR, ch.subject, ch.chapterSlug);
    const exPath = path.join(chapterDir, 'exercices.json');
    const exFile = readJsonSafe<ExercicesFile>(exPath, {
      subject: ch.subject,
      chapterSlug: ch.chapterSlug,
      exercices: [],
    });
    if (Array.isArray(exFile.exercices) && exFile.exercices.length > 0) {
      const coursPath = path.join(chapterDir, 'cours.md');
      const rawMd = fs.existsSync(coursPath) ? fs.readFileSync(coursPath, 'utf8') : '';
      const formulasHtml = rawMd ? await extractChapterFormulasHtml(rawMd) : '';
      pools.push({
        subject: ch.subject,
        chapterSlug: ch.chapterSlug,
        chapterNumber: ch.frontmatter.chapterNumber,
        chapterTitle: ch.frontmatter.title,
        formulasHtml,
        exercices: exFile.exercices,
      });
    }
  }

  return pools;
}

export interface ReviewChapterPool {
  subject: SubjectId;
  chapterSlug: string;
  chapterTitle: string;
  flashcards: Array<{
    id: string;
    notion: string;
    category: string;
    front: string;
    back: string;
  }>;
  exercices: Array<{
    id: string;
    title: string;
    notion: string;
    difficulty: string;
  }>;
}

export async function getAllReviewPools(): Promise<ReviewChapterPool[]> {
  const chapters = await getAllChapters();
  const pools: ReviewChapterPool[] = [];

  for (const ch of chapters) {
    const chapterDir = path.join(CONTENT_DIR, ch.subject, ch.chapterSlug);
    const fcFile = readJsonSafe<FlashcardsFile>(path.join(chapterDir, 'flashcards.json'), {
      subject: ch.subject,
      chapterSlug: ch.chapterSlug,
      cards: [],
    });
    const exFile = readJsonSafe<ExercicesFile>(path.join(chapterDir, 'exercices.json'), {
      subject: ch.subject,
      chapterSlug: ch.chapterSlug,
      exercices: [],
    });

    pools.push({
      subject: ch.subject,
      chapterSlug: ch.chapterSlug,
      chapterTitle: ch.frontmatter.title,
      flashcards: (fcFile.cards ?? []).map((c) => ({
        id: c.id,
        notion: c.notion,
        category: c.category,
        front: c.front,
        back: c.back,
      })),
      exercices: (exFile.exercices ?? []).map((e) => ({
        id: e.id,
        title: e.title,
        notion: e.notion,
        difficulty: e.difficulty,
      })),
    });
  }

  return pools;
}
