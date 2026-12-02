import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';

import { compileCourseMarkdown, parseCourseFrontmatter } from '../src/lib/markdown.ts';

const ALLOWED_SUBJECTS = ['mathematiques', 'physique-chimie', 'philosophie', 'histoire', 'geographie'];
const ALLOWED_CALLOUTS = new Set([
  'definition',
  'theoreme',
  'methode',
  'attention',
  'formule',
  'prerequis',
]);
const ALLOWED_DIFFICULTIES = new Set(['facile', 'moyen', 'bac']);
const ALLOWED_FLASHCARD_CATS = new Set(['definition', 'formule', 'methode', 'repere', 'piege']);
const ALLOWED_INPUT_MODES = new Set([
  'mathlive',
  'numeric',
  'mcq',
  'tree',
  'editorial',
  'self-eval',
]);

const projectRoot = process.cwd();
const contentDir = path.join(projectRoot, 'content');

const minChaptersArg = process.argv.find((arg) => arg.startsWith('--min-chapters='));
const minChapters = minChaptersArg ? Number(minChaptersArg.split('=')[1]) : 0;

let katexCount = 0;
let annalesVerified = 0;
const errors = [];

function addError(scope, message) {
  errors.push(`[${scope}] ${message}`);
}

function isValidHttpUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const u = new URL(url);
    return (
      (u.protocol === 'https:' || u.protocol === 'http:') &&
      u.hostname.length > 0 &&
      u.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

function validateKatexExpr(expr, displayMode, scope) {
  katexCount += 1;
  try {
    katex.renderToString(expr, { displayMode, throwOnError: true, strict: false });
  } catch (err) {
    addError(scope, `KaTeX error in "${expr}": ${err instanceof Error ? err.message : String(err)}`);
  }
}

function validateInlineMathStrings(text, scope) {
  if (typeof text !== 'string' || !text.includes('$')) return;
  const tree = unified().use(remarkParse).use(remarkMath).parse(text);
  visit(tree, (node) => {
    if (node.type === 'math' || node.type === 'inlineMath') {
      validateKatexExpr(node.value, node.type === 'math', scope);
    }
  });
}

async function validateChapter(subject, chapterSlug, chapterDir) {
  const scope = `${subject}/${chapterSlug}`;
  const requiredFiles = ['cours.md', 'quiz.json', 'flashcards.json', 'exercices.json'];

  for (const file of requiredFiles) {
    if (!fs.existsSync(path.join(chapterDir, file))) {
      addError(scope, `Missing required file: ${file}`);
    }
  }

  // 1. Validate cours.md
  const coursPath = path.join(chapterDir, 'cours.md');
  if (fs.existsSync(coursPath)) {
    const rawMd = fs.readFileSync(coursPath, 'utf8');
    const { frontmatter, content } = parseCourseFrontmatter(rawMd);

    if (!frontmatter.title || frontmatter.title === 'Chapitre sans titre') {
      addError(`${scope}/cours.md`, 'Missing frontmatter title');
    }
    if (frontmatter.subject !== subject) {
      addError(`${scope}/cours.md`, `Frontmatter subject "${frontmatter.subject}" !== "${subject}"`);
    }
    if (frontmatter.chapterSlug && frontmatter.chapterSlug !== chapterSlug) {
      addError(
        `${scope}/cours.md`,
        `Frontmatter chapterSlug "${frontmatter.chapterSlug}" !== "${chapterSlug}"`
      );
    }
    if (frontmatter.sourceScope === 'lgf' && frontmatter.sourceDocs.length === 0) {
      addError(`${scope}/cours.md`, 'sourceScope "lgf" requires non-empty sourceDocs');
    }

    const mdast = unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkDirective)
      .use(remarkMath)
      .parse(content);

    visit(mdast, (node) => {
      if (node.type === 'math' || node.type === 'inlineMath') {
        validateKatexExpr(node.value, node.type === 'math', `${scope}/cours.md`);
      }
      if (node.type === 'containerDirective') {
        if (!ALLOWED_CALLOUTS.has(node.name)) {
          addError(`${scope}/cours.md`, `Unknown containerDirective ":::${node.name}"`);
        }
        if (node.name === 'formule') {
          const attrs = node.attributes ?? {};
          if (!attrs.usage || !attrs.units || !attrs.trap) {
            addError(
              `${scope}/cours.md`,
              ':::formule requires usage, units, and trap attributes'
            );
          }
          if (attrs.usage) validateInlineMathStrings(attrs.usage, `${scope}/cours.md[usage]`);
          if (attrs.units) validateInlineMathStrings(attrs.units, `${scope}/cours.md[units]`);
          if (attrs.trap) validateInlineMathStrings(attrs.trap, `${scope}/cours.md[trap]`);
        }
      }
    });

    const compiled = await compileCourseMarkdown(rawMd);
    for (const kErr of compiled.katexErrors) {
      addError(`${scope}/cours.md`, kErr);
    }
  }

  // 2. Validate quiz.json
  const quizPath = path.join(chapterDir, 'quiz.json');
  if (fs.existsSync(quizPath)) {
    try {
      const quiz = JSON.parse(fs.readFileSync(quizPath, 'utf8'));
      if (quiz.subject !== subject || quiz.chapterSlug !== chapterSlug) {
        addError(`${scope}/quiz.json`, 'Mismatched subject or chapterSlug');
      }
      if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
        addError(`${scope}/quiz.json`, 'questions must be a non-empty array');
      } else {
        const ids = new Set();
        for (const q of quiz.questions) {
          if (!q.id || ids.has(q.id)) {
            addError(`${scope}/quiz.json`, `Duplicate or missing question id: ${q.id}`);
          }
          ids.add(q.id);
          if (!ALLOWED_DIFFICULTIES.has(q.difficulty)) {
            addError(`${scope}/quiz.json`, `Invalid difficulty on ${q.id}`);
          }
          validateInlineMathStrings(q.prompt, `${scope}/quiz.json[${q.id}].prompt`);
          validateInlineMathStrings(q.explanation, `${scope}/quiz.json[${q.id}].explanation`);
          if (q.hint) validateInlineMathStrings(q.hint, `${scope}/quiz.json[${q.id}].hint`);
          if (q.expectedDisplay) {
            validateInlineMathStrings(
              q.expectedDisplay,
              `${scope}/quiz.json[${q.id}].expectedDisplay`
            );
          }
          if (typeof q.expectedLatex === 'string' && q.expectedLatex.trim()) {
            validateKatexExpr(
              q.expectedLatex,
              false,
              `${scope}/quiz.json[${q.id}].expectedLatex`
            );
          }
          if (q.type === 'mcq') {
            if (!Array.isArray(q.choices) || q.choices.length < 2) {
              addError(`${scope}/quiz.json`, `MCQ ${q.id} needs >= 2 choices`);
            } else {
              q.choices.forEach((c, idx) =>
                validateInlineMathStrings(c, `${scope}/quiz.json[${q.id}].choices[${idx}]`)
              );
              if (
                typeof q.correctIndex !== 'number' ||
                q.correctIndex < 0 ||
                q.correctIndex >= q.choices.length
              ) {
                addError(`${scope}/quiz.json`, `MCQ ${q.id} invalid correctIndex`);
              }
            }
          } else if (q.type === 'numeric') {
            if (typeof q.expectedNumeric !== 'number' || !Number.isFinite(q.expectedNumeric)) {
              addError(`${scope}/quiz.json`, `Numeric ${q.id} missing finite expectedNumeric`);
            }
          } else {
            addError(`${scope}/quiz.json`, `Invalid type "${q.type}" on ${q.id}`);
          }
        }
      }
    } catch (err) {
      addError(`${scope}/quiz.json`, `JSON parse error: ${err.message}`);
    }
  }

  // 3. Validate flashcards.json
  const fcPath = path.join(chapterDir, 'flashcards.json');
  if (fs.existsSync(fcPath)) {
    try {
      const fc = JSON.parse(fs.readFileSync(fcPath, 'utf8'));
      if (fc.subject !== subject || fc.chapterSlug !== chapterSlug) {
        addError(`${scope}/flashcards.json`, 'Mismatched subject or chapterSlug');
      }
      if (!Array.isArray(fc.cards) || fc.cards.length === 0) {
        addError(`${scope}/flashcards.json`, 'cards must be a non-empty array');
      } else {
        const ids = new Set();
        for (const card of fc.cards) {
          if (!card.id || ids.has(card.id)) {
            addError(`${scope}/flashcards.json`, `Duplicate or missing card id: ${card.id}`);
          }
          ids.add(card.id);
          if (!ALLOWED_FLASHCARD_CATS.has(card.category)) {
            addError(`${scope}/flashcards.json`, `Invalid category on ${card.id}`);
          }
          if (!card.front || !card.back) {
            addError(`${scope}/flashcards.json`, `Card ${card.id} needs front and back`);
          }
          validateInlineMathStrings(card.front, `${scope}/flashcards.json[${card.id}].front`);
          validateInlineMathStrings(card.back, `${scope}/flashcards.json[${card.id}].back`);
          if (card.hint) {
            validateInlineMathStrings(card.hint, `${scope}/flashcards.json[${card.id}].hint`);
          }
        }
      }
    } catch (err) {
      addError(`${scope}/flashcards.json`, `JSON parse error: ${err.message}`);
    }
  }

  // 4. Validate exercices.json
  const exPath = path.join(chapterDir, 'exercices.json');
  if (fs.existsSync(exPath)) {
    try {
      const exFile = JSON.parse(fs.readFileSync(exPath, 'utf8'));
      if (exFile.subject !== subject || exFile.chapterSlug !== chapterSlug) {
        addError(`${scope}/exercices.json`, 'Mismatched subject or chapterSlug');
      }
      if (!Array.isArray(exFile.exercices) || exFile.exercices.length === 0) {
        addError(`${scope}/exercices.json`, 'exercices must be a non-empty array');
      } else {
        const ids = new Set();
        for (const ex of exFile.exercices) {
          if (!ex.id || ids.has(ex.id)) {
            addError(`${scope}/exercices.json`, `Duplicate or missing exercise id: ${ex.id}`);
          }
          ids.add(ex.id);
          if (!ALLOWED_DIFFICULTIES.has(ex.difficulty)) {
            addError(`${scope}/exercices.json`, `Invalid difficulty on ${ex.id}`);
          }
          if (!ex.reflexeCle || !ex.context) {
            addError(`${scope}/exercices.json`, `Exercise ${ex.id} missing reflexeCle or context`);
          }
          validateInlineMathStrings(ex.reflexeCle, `${scope}/exercices.json[${ex.id}].reflexeCle`);
          validateInlineMathStrings(ex.context, `${scope}/exercices.json[${ex.id}].context`);

          if (ex.isAnnale) {
            if (
              !ex.annale ||
              !ex.annale.session ||
              !Number.isFinite(ex.annale.annee) ||
              !ex.annale.titre ||
              !ex.annale.sourceName ||
              !isValidHttpUrl(ex.annale.sourceUrl)
            ) {
              addError(
                `${scope}/exercices.json`,
                `Annale exercise ${ex.id} missing valid annale citation or https:// sourceUrl`
              );
            } else {
              annalesVerified += 1;
            }
          }

          if (!Array.isArray(ex.parts) || ex.parts.length === 0) {
            addError(`${scope}/exercices.json`, `Exercise ${ex.id} needs non-empty parts[]`);
          } else {
            for (const part of ex.parts) {
              const pScope = `${scope}/exercices.json[${ex.id}.${part.id}]`;
              if (!ALLOWED_INPUT_MODES.has(part.inputMode)) {
                addError(pScope, `Invalid inputMode: ${part.inputMode}`);
              }
              validateInlineMathStrings(part.prompt, `${pScope}.prompt`);
              if (Array.isArray(part.choices)) {
                part.choices.forEach((c, idx) =>
                  validateInlineMathStrings(c, `${pScope}.choices[${idx}]`)
                );
              }
              if (part.inputMode === 'mcq') {
                if (!Array.isArray(part.choices) || part.choices.length < 2) {
                  addError(pScope, 'MCQ part needs >= 2 choices');
                } else if (
                  typeof part.correctIndex !== 'number' ||
                  part.correctIndex < 0 ||
                  part.correctIndex >= part.choices.length
                ) {
                  addError(pScope, 'MCQ part invalid correctIndex');
                }
              }
              if (part.expectedDisplay) {
                validateInlineMathStrings(part.expectedDisplay, `${pScope}.expectedDisplay`);
              } else {
                addError(pScope, 'Missing expectedDisplay');
              }
              if (typeof part.expectedLatex === 'string' && part.expectedLatex.trim()) {
                validateKatexExpr(part.expectedLatex, false, `${pScope}.expectedLatex`);
              }
              if (!Array.isArray(part.hints) || part.hints.length === 0) {
                addError(pScope, 'Missing non-empty hints[]');
              } else {
                part.hints.forEach((h, idx) =>
                  validateInlineMathStrings(h, `${pScope}.hints[${idx}]`)
                );
              }
              if (!Array.isArray(part.solutionSteps) || part.solutionSteps.length === 0) {
                addError(pScope, 'Missing non-empty solutionSteps[]');
              } else {
                part.solutionSteps.forEach((st, idx) =>
                  validateInlineMathStrings(st.content, `${pScope}.solutionSteps[${idx}]`)
                );
              }
            }
          }
        }
      }
    } catch (err) {
      addError(`${scope}/exercices.json`, `JSON parse error: ${err.message}`);
    }
  }
}

async function main() {
  if (!fs.existsSync(contentDir)) {
    if (minChapters > 0) {
      console.error(`[validate-content] content/ directory missing (expected >= ${minChapters} chapters).`);
      process.exit(1);
    }
    console.warn('[validate-content] content/ directory not found (M1 baseline) — skipping with exit 0.');
    process.exit(0);
  }

  const topEntries = fs.readdirSync(contentDir, { withFileTypes: true });
  for (const entry of topEntries) {
    if (entry.isDirectory() && !entry.name.startsWith('.') && !ALLOWED_SUBJECTS.includes(entry.name)) {
      addError('content/', `Unexpected subject directory "${entry.name}"`);
    }
  }

  let chapterCount = 0;
  for (const subject of ALLOWED_SUBJECTS) {
    const subjectDir = path.join(contentDir, subject);
    if (!fs.existsSync(subjectDir)) continue;

    for (const entry of fs.readdirSync(subjectDir, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      chapterCount += 1;
      await validateChapter(subject, entry.name, path.join(subjectDir, entry.name));
    }
  }

  if (chapterCount === 0 && minChapters === 0) {
    console.warn('[validate-content] 0 chapters present in content/ (M1 baseline) — exit 0.');
    process.exit(0);
  }

  if (chapterCount < minChapters) {
    addError('summary', `Expected at least ${minChapters} chapters, found ${chapterCount}`);
  }

  console.log(
    `[validate-content] Chapters: ${chapterCount} | KaTeX expressions checked: ${katexCount} | Annales verified: ${annalesVerified} | Errors: ${errors.length}`
  );

  if (errors.length > 0) {
    for (const err of errors) {
      console.error(`  ✗ ${err}`);
    }
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[validate-content] Fatal error:', err);
  process.exit(1);
});
