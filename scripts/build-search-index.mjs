import fs from 'node:fs';
import path from 'node:path';

import { extractCourseSearchEntries } from '../src/lib/markdown.ts';

const SUBJECT_ORDER = ['mathematiques', 'physique-chimie', 'philosophie', 'histoire', 'geographie'];
const projectRoot = process.cwd();
const contentDir = path.join(projectRoot, 'content');
const catalogPath = path.join(projectRoot, 'src/data/outils-catalog.json');
const outPath = path.join(projectRoot, 'public/search-index.json');

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function stripLatexSyntax(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/\$\$?/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function main() {
  const items = [];

  if (fs.existsSync(contentDir)) {
    for (const subject of SUBJECT_ORDER) {
      const subjectDir = path.join(contentDir, subject);
      if (!fs.existsSync(subjectDir)) continue;

      const entries = fs.readdirSync(subjectDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
        const chapterSlug = entry.name;
        const chapterDir = path.join(subjectDir, chapterSlug);
        const coursPath = path.join(chapterDir, 'cours.md');
        if (!fs.existsSync(coursPath)) continue;

        const rawMd = fs.readFileSync(coursPath, 'utf8');
        const courseItems = await extractCourseSearchEntries(rawMd, subject, chapterSlug);
        items.push(...courseItems);

        const chapterTitle =
          courseItems.find((it) => it.kind === 'chapter')?.title ?? chapterSlug;

        const flashcardsJson = readJsonIfExists(path.join(chapterDir, 'flashcards.json'));
        if (flashcardsJson && Array.isArray(flashcardsJson.cards)) {
          for (const card of flashcardsJson.cards) {
            if (!card?.id || !card?.front) continue;
            items.push({
              id: `flashcard:${subject}:${chapterSlug}:${card.id}`,
              kind: 'flashcard',
              subject,
              title: stripLatexSyntax(card.front).slice(0, 120),
              subtitle: `${chapterTitle} — ${card.notion ?? 'Flashcard'}`,
              snippet: stripLatexSyntax(card.back ?? '').slice(0, 200),
              keywords: [
                chapterTitle,
                card.notion ?? '',
                ...(Array.isArray(card.tags) ? card.tags : []),
              ].filter(Boolean),
              href: `/matiere/${subject}/${chapterSlug}/?tab=flashcards`,
              badge: 'Flashcard',
            });
          }
        }

        const exercicesJson = readJsonIfExists(path.join(chapterDir, 'exercices.json'));
        if (exercicesJson && Array.isArray(exercicesJson.exercices)) {
          for (const ex of exercicesJson.exercices) {
            if (!ex?.id || !ex?.title) continue;
            const isAnnale = Boolean(ex.isAnnale && ex.annale);
            const annaleMeta = isAnnale
              ? `${ex.annale.session} ${ex.annale.annee}${ex.annale.centre ? ` (${ex.annale.centre})` : ''} — ${ex.annale.titre}`
              : '';
            items.push({
              id: `${isAnnale ? 'annale' : 'exercice'}:${subject}:${chapterSlug}:${ex.id}`,
              kind: isAnnale ? 'annale' : 'exercice',
              subject,
              title: ex.title,
              subtitle: isAnnale ? `${chapterTitle} · ${annaleMeta}` : `${chapterTitle} · ${ex.notion ?? ''}`,
              snippet: stripLatexSyntax(ex.reflexeCle || ex.context || '').slice(0, 220),
              keywords: [
                chapterTitle,
                ex.notion ?? '',
                ex.difficulty ?? '',
                isAnnale ? ex.annale.session : '',
                isAnnale ? String(ex.annale.annee) : '',
                isAnnale ? ex.annale.sourceName : '',
              ].filter(Boolean),
              href: `/matiere/${subject}/${chapterSlug}/?tab=exercices`,
              badge: isAnnale ? `Annale ${ex.annale.annee}` : 'Exercice',
            });
          }
        }
      }
    }
  }

  const catalog = readJsonIfExists(catalogPath);
  if (catalog) {
    if (Array.isArray(catalog.sosPremiereFiches)) {
      for (const fiche of catalog.sosPremiereFiches) {
        items.push({
          id: `sos:${fiche.id}`,
          kind: 'sos-premiere',
          subject: 'outils',
          title: fiche.title,
          subtitle: 'SOS « Vu en Première »',
          snippet: `${fiche.summary} Piège : ${fiche.trap}`.slice(0, 220),
          keywords: ['SOS', 'Première', 'Rappel', fiche.subject],
          href: `/outils/#sos-${fiche.id}`,
          badge: 'SOS 1re',
        });
      }
    }

    if (Array.isArray(catalog.philoReperes)) {
      for (const rep of catalog.philoReperes) {
        const pairSummary = Array.isArray(rep.pairs)
          ? rep.pairs.map((p) => `${p.term} : ${p.definition}`).join(' | ')
          : '';
        items.push({
          id: `repere:${rep.id}`,
          kind: 'repere-philo',
          subject: 'outils',
          title: rep.title,
          subtitle: `Repère Philo n°${rep.number}`,
          snippet: pairSummary.slice(0, 220),
          keywords: ['Philo', 'Repère', ...(Array.isArray(rep.notions) ? rep.notions : [])],
          href: `/outils/#repere-${rep.id}`,
          badge: 'Repère Philo',
        });
      }
    }

    if (Array.isArray(catalog.histoireTimeline)) {
      for (const ev of catalog.histoireTimeline) {
        items.push({
          id: `frise:${ev.id}`,
          kind: 'frise-histoire',
          subject: 'outils',
          title: `${ev.dateLabel} — ${ev.title}`,
          subtitle: `Histoire · Thème ${ev.themeNumber}`,
          snippet: ev.summary.slice(0, 220),
          keywords: ['Histoire', 'Frise', String(ev.year), `Thème ${ev.themeNumber}`],
          href: `/outils/#frise-${ev.id}`,
          badge: String(ev.year),
        });
      }
    }
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(items), 'utf8');
  console.log(`[build-search-index] Wrote ${items.length} search items to public/search-index.json.`);
}

main().catch((err) => {
  console.error('[build-search-index] Failed:', err);
  process.exit(1);
});
