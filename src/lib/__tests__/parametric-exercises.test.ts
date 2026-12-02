import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  generateParametricExercisesForSubject,
  PARAMETRIC_TEMPLATES,
} from '@/lib/parametric-exercises';

describe('parametric 6-question Bac exercise generators', () => {
  it('generates valid 6-part exercises for all 8 templates with varying values across seeds', () => {
    assert.equal(PARAMETRIC_TEMPLATES.length, 8);
    for (const tpl of PARAMETRIC_TEMPLATES) {
      const ex1 = tpl.generate(101);
      const ex2 = tpl.generate(20202);
      assert.equal(ex1.parts.length, 6, `${tpl.id} should have 6 parts`);
      assert.equal(ex2.parts.length, 6, `${tpl.id} should have 6 parts`);
      assert.notEqual(ex1.id, ex2.id, `${tpl.id} should vary ids`);
      for (const p of ex1.parts) {
        assert.ok(p.hints.length > 0, `${tpl.id}.${p.id} needs hints`);
        assert.ok(p.solutionSteps.length > 0, `${tpl.id}.${p.id} needs solutionSteps`);
        assert.ok(p.expectedDisplay.length > 0, `${tpl.id}.${p.id} needs expectedDisplay`);
      }
    }
  });

  it('respects subject and chapter slug filters in generateParametricExercisesForSubject', () => {
    const mathSet = generateParametricExercisesForSubject('mathematiques', ['suites', 'geometrie-espace'], 2);
    assert.equal(mathSet.length, 2);
    for (const item of mathSet) {
      assert.ok(['suites', 'geometrie-espace'].includes(item.chapterSlug));
    }
  });
});
