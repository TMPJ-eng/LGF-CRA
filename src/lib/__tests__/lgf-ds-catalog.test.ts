import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import katex from 'katex';

import { LGF_DS_PRESETS } from '@/lib/lgf-ds-catalog';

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

describe('LGF_DS_PRESETS', () => {
  it('contains all 5 real LGF Maths D.S.T. (DS1 to DS5)', () => {
    assert.deepEqual(
      LGF_DS_PRESETS.map((d) => d.id),
      ['lgf-dst-1', 'lgf-dst-2', 'lgf-dst-3', 'lgf-dst-4', 'lgf-dst-5']
    );
  });

  it('has valid structure, hints, step-by-step corrections, and KaTeX in every DS', () => {
    for (const ds of LGF_DS_PRESETS) {
      assert.ok(ds.durationMinutes >= 45, `${ds.id} duration`);
      assert.equal(ds.totalPoints, 20, `${ds.id} totalPoints`);
      assert.ok(ds.exercices.length >= 1, `${ds.id} exercices count`);
      const totalParts = ds.exercices.reduce((acc, item) => acc + item.exercise.parts.length, 0);
      assert.ok(totalParts >= 6, `${ds.id} total parts count (${totalParts})`);

      for (const item of ds.exercices) {
        const ex = item.exercise;
        assert.ok(ex.parts.length >= 3, `${ds.id}/${ex.id} parts count`);
        assertValidKatex(ex.context, `${ds.id}/${ex.id}/context`);
        if (ex.reflexeCle) assertValidKatex(ex.reflexeCle, `${ds.id}/${ex.id}/reflexeCle`);

        for (const part of ex.parts) {
          assert.ok(part.hints.length >= 1, `${ds.id}/${ex.id}/${part.id} hints`);
          assert.ok(part.solutionSteps.length >= 1, `${ds.id}/${ex.id}/${part.id} solutionSteps`);
          assertValidKatex(part.label, `${ds.id}/${ex.id}/${part.id}/label`);
          assertValidKatex(part.prompt, `${ds.id}/${ex.id}/${part.id}/prompt`);
          assertValidKatex(part.expectedDisplay, `${ds.id}/${ex.id}/${part.id}/expectedDisplay`);
          for (const h of part.hints) {
            assertValidKatex(h, `${ds.id}/${ex.id}/${part.id}/hint`);
          }
          for (const s of part.solutionSteps) {
            assertValidKatex(s.title, `${ds.id}/${ex.id}/${part.id}/stepTitle`);
            assertValidKatex(s.content, `${ds.id}/${ex.id}/${part.id}/stepContent`);
          }
        }
      }
    }
  });
});
