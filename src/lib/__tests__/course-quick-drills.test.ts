import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import katex from 'katex';

import { getQuickDrillsForChapter } from '@/lib/course-quick-drills';
import { getSimpleExplainersForChapter } from '@/lib/simple-explainers';
import type { SubjectId } from '@/types/content';

const INLINE_MATH_RE = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;

function assertValidKatex(text: string, context: string) {
  let match: RegExpExecArray | null;
  INLINE_MATH_RE.lastIndex = 0;
  while ((match = INLINE_MATH_RE.exec(text)) !== null) {
    const expr = (match[1] ?? match[2] ?? '').trim();
    const displayMode = Boolean(match[1]);
    assert.doesNotThrow(
      () => katex.renderToString(expr, { displayMode, throwOnError: true }),
      `${context}: invalid KaTeX "${expr}"`
    );
  }
}

const ALL_CHAPTERS: Array<[SubjectId, string]> = [
  ['mathematiques', 'suites'],
  ['mathematiques', 'geometrie-espace'],
  ['mathematiques', 'denombrement'],
  ['mathematiques', 'limites-fonctions'],
  ['mathematiques', 'schema-bernoulli'],
  ['physique-chimie', 'acides-bases'],
  ['physique-chimie', 'methodes-physiques-analyse'],
  ['physique-chimie', 'methodes-chimiques-analyse'],
  ['physique-chimie', 'newton'],
  ['physique-chimie', 'champ-uniforme'],
  ['physique-chimie', 'sons-doppler'],
  ['physique-chimie', 'diffraction-interferences'],
  ['philosophie', 'methode'],
  ['philosophie', 'conscience-liberte'],
  ['philosophie', 'bonheur'],
  ['histoire', 'crise-1929'],
  ['histoire', 'regimes-totalitaires'],
  ['histoire', 'seconde-guerre-mondiale'],
  ['geographie', 'mers-oceans-mondialisation'],
  ['geographie', 'mers-oceans-appropriation'],
];

describe('CourseQuickDrills (all 20 chapters)', () => {
  it('provides at least 3 valid quick drills with valid KaTeX for every chapter', () => {
    for (const [subject, slug] of ALL_CHAPTERS) {
      const drills = getQuickDrillsForChapter(subject, slug);
      assert.ok(drills.length >= 3, `${subject}/${slug} should have >= 3 quick drills (got ${drills.length})`);
      for (const d of drills) {
        assert.equal(d.choices.length, 4, `${d.id} should have 4 choices`);
        assert.ok(d.correctIndex >= 0 && d.correctIndex < 4, `${d.id} valid correctIndex`);
        assert.ok(d.howToApply.length >= 2, `${d.id} should have >= 2 explanation steps`);
        assertValidKatex(d.notion, `${d.id}/notion`);
        assertValidKatex(d.formulaUsed, `${d.id}/formulaUsed`);
        assertValidKatex(d.prompt, `${d.id}/prompt`);
        assertValidKatex(d.keyTakeaway, `${d.id}/keyTakeaway`);
        for (const c of d.choices) assertValidKatex(c, `${d.id}/choice`);
        for (const s of d.howToApply) assertValidKatex(s, `${d.id}/step`);
      }
    }
  });

  it('provides at least 2 simple explainers with valid KaTeX for every chapter', () => {
    for (const [subject, slug] of ALL_CHAPTERS) {
      const items = getSimpleExplainersForChapter(subject, slug);
      assert.ok(items.length >= 2, `${subject}/${slug} should have >= 2 simple explainers (got ${items.length})`);
      for (const it of items) {
        assertValidKatex(it.formulaOrNotion, `${it.id}/title`);
        assertValidKatex(it.inPlainFrench, `${it.id}/inPlainFrench`);
        assertValidKatex(it.whenToUse, `${it.id}/whenToUse`);
        assertValidKatex(it.realExample, `${it.id}/realExample`);
      }
    }
  });
});
