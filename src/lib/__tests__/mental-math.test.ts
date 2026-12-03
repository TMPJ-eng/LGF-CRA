import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import katex from 'katex';

import { renderMathMarkdownToHtml } from '@/components/ui/MathText';
import { getAllChapters, getChapterData } from '@/lib/content';
import { checkMathAnswer } from '@/lib/math-eval';
import {
  createSeededRng,
  generateMentalQuestion,
  getGeneratorsForChapter,
  getGeneratorsForFilter,
  MENTAL_GENERATORS,
} from '@/lib/mental-math/registry';

function assertValidInlineKatex(text: string, context: string) {
  const regex = /\$([^$]+)\$/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const expr = match[1]!.trim();
    if (!expr) continue;
    assert.doesNotThrow(
      () => katex.renderToString(expr, { throwOnError: true, strict: false }),
      `Invalid KaTeX in ${context}: ${expr}`
    );
  }
}

describe('Exos de tête — Mental Math Registry', () => {
  it('covers every single chapter in content/ with at least 8 generators for sciences and 2 for humanities', async () => {
    const chapters = await getAllChapters();
    assert.ok(chapters.length >= 20, `Expected at least 20 chapters, got ${chapters.length}`);

    for (const ch of chapters) {
      const gens = getGeneratorsForChapter(ch.subject, ch.chapterSlug);
      const minRequired =
        ch.subject === 'mathematiques' || ch.subject === 'physique-chimie' ? 8 : 2;
      assert.ok(
        gens.length >= minRequired,
        `Chapter ${ch.subject}/${ch.chapterSlug} must have at least ${minRequired} mental-math generators (found ${gens.length})`
      );
    }
  });

  it('keeps proba-13 intact (13) and exposes all 4 VA Première generators in va-premiere, proba-premiere & premiere', () => {
    const proba13 = getGeneratorsForFilter({ kind: 'proba-13' });
    assert.equal(proba13.length, 13, `Expected exactly 13 proba-13 generators, got ${proba13.length}`);

    const vaIds = [
      'prem-va-loi-case-manquante',
      'prem-va-esperance',
      'prem-va-jeu-equitable',
      'prem-va-variance-ecart-type',
    ];
    const proba13Ids = new Set(proba13.map((g) => g.id));
    const vaPremIds = new Set(getGeneratorsForFilter({ kind: 'va-premiere' }).map((g) => g.id));
    const probaPremIds = new Set(getGeneratorsForFilter({ kind: 'proba-premiere' }).map((g) => g.id));
    const premIds = new Set(getGeneratorsForFilter({ kind: 'premiere' }).map((g) => g.id));

    assert.equal(vaPremIds.size, 4, `Expected exactly 4 va-premiere generators, got ${vaPremIds.size}`);
    for (const id of vaIds) {
      assert.equal(proba13Ids.has(id), false, `${id} must NOT be in proba-13`);
      assert.equal(vaPremIds.has(id), true, `${id} must be in va-premiere`);
      assert.equal(probaPremIds.has(id), true, `${id} must be in proba-premiere`);
      assert.equal(premIds.has(id), true, `${id} must be in premiere`);
    }
  });

  it('renders bold markdown wrapping KaTeX (**$E(X)$**) without raw asterisks', () => {
    const html = renderMathMarkdownToHtml(
      "Calculer de tête l'espérance **$E(X)$** et la **variance $V(X)$**."
    );
    assert.ok(html.includes('<strong'), 'Expected <strong> tag in rendered HTML');
    assert.equal(html.includes('**'), false, `Raw ** leaked into HTML: ${html}`);
  });

  it('guarantees strictly distinct sorted x_i in prem-va-esperance, spoiler-free hintBefore, and valid courseAnchor', async () => {
    const chData = await getChapterData('mathematiques', 'schema-bernoulli');
    assert.ok(chData, 'Expected schema-bernoulli chapter data');
    const tocIds = new Set(chData.course.toc.map((h) => h.id));

    const vaGens = getGeneratorsForFilter({ kind: 'va-premiere' });
    for (const gen of vaGens) {
      assert.ok(
        gen.courseAnchor && tocIds.has(gen.courseAnchor),
        `${gen.id}: courseAnchor "${gen.courseAnchor}" not found in schema-bernoulli TOC (${[...tocIds].join(', ')})`
      );
      const rng = createSeededRng(777);
      for (let i = 0; i < 25; i += 1) {
        const q = gen.generate(rng);
        assert.ok(q.hintBefore && q.hintBefore.length > 10, `${gen.id}: missing hintBefore`);
        assertValidInlineKatex(q.hintBefore, `${gen.id} hintBefore`);
        if (gen.id === 'prem-va-esperance' && q.visual?.kind === 'law-table') {
          const nums = q.visual.values.map(Number);
          assert.equal(new Set(nums).size, nums.length, `Duplicate x_i found: ${nums.join(', ')}`);
          for (let k = 1; k < nums.length; k += 1) {
            assert.ok(nums[k - 1]! < nums[k]!, `x_i not strictly ascending: ${nums.join(', ')}`);
          }
        }
      }
    }
  });

  it('generates valid KaTeX and self-consistent answers across multiple seeds for every generator', () => {
    for (const gen of MENTAL_GENERATORS) {
      const rng = createSeededRng(42);
      for (let i = 0; i < 6; i += 1) {
        const q = gen.generate(rng);
        assert.equal(q.generatorId, gen.id);
        assert.ok(q.prompt.length > 10, `${gen.id}: prompt too short`);
        assert.ok(q.mentalTip.length > 10, `${gen.id}: mentalTip too short`);
        assertValidInlineKatex(q.prompt, `${gen.id} prompt`);
        assertValidInlineKatex(q.answerDisplay, `${gen.id} answerDisplay`);
        assertValidInlineKatex(q.mentalTip, `${gen.id} mentalTip`);

        if (q.inputKind === 'mcq') {
          assert.ok(Array.isArray(q.choices) && q.choices.length >= 2, `${gen.id}: invalid mcq choices`);
          assert.ok(
            typeof q.correctIndex === 'number' &&
              q.correctIndex >= 0 &&
              q.correctIndex < q.choices.length,
            `${gen.id}: invalid correctIndex`
          );
          for (const ch of q.choices) {
            assertValidInlineKatex(ch, `${gen.id} choice`);
          }
        } else if (q.inputKind === 'tree') {
          assert.ok(q.treeExercise, `${gen.id}: missing treeExercise`);
          for (const branch of Object.values(q.treeExercise.branches)) {
            assert.ok(branch.value > 0 && branch.value < 1, `${gen.id}: invalid tree branch probability`);
          }
        } else {
          assert.ok(q.evalOptions, `${gen.id}: missing evalOptions`);
          if (q.evalOptions.mode === 'numeric' && typeof q.evalOptions.expectedNumeric === 'number') {
            assert.ok(Number.isFinite(q.evalOptions.expectedNumeric), `${gen.id}: non-finite expectedNumeric`);
            const check = checkMathAnswer(String(q.evalOptions.expectedNumeric), q.evalOptions);
            assert.equal(check.isCorrect, true, `${gen.id}: expectedNumeric fails self-check`);
          }
          if (q.evalOptions.mode === 'symbolic' && q.evalOptions.expectedLatex) {
            const check = checkMathAnswer(q.evalOptions.expectedLatex, q.evalOptions);
            assert.equal(check.isCorrect, true, `${gen.id}: expectedLatex fails self-check`);
          }
        }
      }
    }
  });

  it('generates mixed questions cleanly without repeating the same generator consecutively', () => {
    const rng = createSeededRng(123);
    const q1 = generateMentalQuestion({ kind: 'all' }, { rng });
    assert.ok(q1);
    const q2 = generateMentalQuestion(
      { kind: 'all' },
      { rng, excludeGeneratorId: q1.generatorId }
    );
    assert.ok(q2);
    assert.notEqual(q1.generatorId, q2.generatorId);
  });
});
