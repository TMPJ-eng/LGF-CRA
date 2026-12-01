import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  checkMathAnswer,
  countSigFigs,
  evaluateLatexNumber,
  normalizeLatexToExpr,
  roundToSigFigs,
} from '@/lib/math-eval';

describe('math-eval normalization & evaluation', () => {
  it('normalizes nested fractions, roots, French decimal commas, and exponents', () => {
    assert.equal(evaluateLatexNumber('0,5'), 0.5);
    assert.equal(evaluateLatexNumber('0{,}5'), 0.5);
    assert.equal(evaluateLatexNumber('\\frac{1}{2}'), 0.5);
    assert.equal(evaluateLatexNumber('\\dfrac{1 + \\frac{1}{2}}{3}'), 0.5);
    assert.equal(evaluateLatexNumber('\\sqrt[3]{-8}'), -2);
    assert.equal(normalizeLatexToExpr('3e^{2x}'), '3e^(2x)');
  });

  it('evaluates numeric tolerance including very small and very large numbers', () => {
    assert.equal(checkMathAnswer('1/2', { mode: 'numeric', expectedNumeric: 0.5 }).isCorrect, true);
    assert.equal(checkMathAnswer('0,5', { mode: 'numeric', expectedNumeric: 0.5 }).isCorrect, true);
    assert.equal(
      checkMathAnswer('0,00032', { mode: 'numeric', expectedNumeric: 0.00032 }).isCorrect,
      true
    );
    // Should NOT treat 0 as equal to 0.00032
    assert.equal(
      checkMathAnswer('0', { mode: 'numeric', expectedNumeric: 0.00032 }).isCorrect,
      false
    );
  });

  it('enforces strictExact in exact-fraction mode', () => {
    const exactOk = checkMathAnswer('\\frac{2}{6}', {
      mode: 'exact-fraction',
      expectedLatex: '\\frac{1}{3}',
      strictExact: true,
    });
    assert.equal(exactOk.isCorrect, true);

    const roundedRejected = checkMathAnswer('0,333', {
      mode: 'exact-fraction',
      expectedLatex: '\\frac{1}{3}',
      strictExact: true,
    });
    assert.equal(roundedRejected.isCorrect, false);
    assert.ok(roundedRejected.feedback.includes('exacte'));
  });

  it('verifies symbolic expressions and domain-restricted functions', () => {
    const res1 = checkMathAnswer('2(x+1)', {
      mode: 'symbolic',
      expectedLatex: '2x+2',
      symbolicVariables: ['x'],
    });
    assert.equal(res1.isCorrect, true);

    const res2 = checkMathAnswer('3e^{2x}', {
      mode: 'symbolic',
      expectedLatex: '3\\exp(2x)',
      symbolicVariables: ['x'],
    });
    assert.equal(res2.isCorrect, true);

    // Domain fallback for ln(x - 4) where primary probes < 4 are out of domain
    const resDomain = checkMathAnswer('\\ln(x-4)', {
      mode: 'symbolic',
      expectedLatex: '\\ln(x-4)',
      symbolicVariables: ['x'],
    });
    assert.equal(resDomain.isCorrect, true);

    // Interval string match
    const resInterval = checkMathAnswer(']-\\infty; 2]', {
      mode: 'symbolic',
      expectedLatex: ']-\\infty ; 2]',
    });
    assert.equal(resInterval.isCorrect, true);
  });

  it('handles scientific notation and significant figures warnings', () => {
    const ok = checkMathAnswer('3,20 \\times 10^{-4}', {
      mode: 'scientific',
      expectedNumeric: 0.00032,
      requireSigFigs: 3,
    });
    assert.equal(ok.isCorrect, true);
    assert.equal(ok.status, 'exact');

    const warn = checkMathAnswer('0,00032', {
      mode: 'scientific',
      expectedNumeric: 0.00032,
      requireSigFigs: 3,
    });
    assert.equal(warn.isCorrect, true);
    assert.equal(warn.status, 'correct_sigfig_warning');
    assert.equal(warn.userSigFigs, 2);

    assert.equal(countSigFigs('0,0450').sigFigs, 3);
    assert.equal(countSigFigs('0,0450').decimals, 4);
    assert.equal(roundToSigFigs(0.3968, 2).decimalStr, '0,40');
    assert.equal(roundToSigFigs(9.99, 2).decimalStr, '10');
  });

  it('supports structural AST nesting depth without failing on deep valid expressions, while rejecting 50+ paren bombs', () => {
    assert.equal(
      checkMathAnswer('(((((x)))))', {
        mode: 'symbolic',
        expectedLatex: 'x',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );

    // 4-level nested fraction: 1 / (1 + 1 / (1 + 1 / (1 + 1/2))) = 1 / (1 + 1 / (1 + 2/3)) = 1 / (1 + 3/5) = 5/8 = 0.625
    const deepFrac = checkMathAnswer(
      '\\frac{1}{1+\\frac{1}{1+\\frac{1}{1+\\frac{1}{2}}}}',
      { mode: 'numeric', expectedNumeric: 0.625 }
    );
    assert.equal(deepFrac.isCorrect, true);

    const parenBomb = `${'('.repeat(55)}x${')'.repeat(55)}`;
    const bombRes = checkMathAnswer(parenBomb, {
      mode: 'symbolic',
      expectedLatex: 'x',
      symbolicVariables: ['x'],
    });
    assert.equal(bombRes.isCorrect, false);
    assert.equal(bombRes.status, 'invalid_syntax');
  });

  it('distinguishes Euler e from tight scientific notation and parses brace-less \\frac\\pi2', () => {
    const expectedMinus4 = 2 * Math.E - 4;
    assert.equal(
      checkMathAnswer('2e - 4', { mode: 'numeric', expectedNumeric: expectedMinus4 }).isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('2\\exponentialE - 4', { mode: 'numeric', expectedNumeric: expectedMinus4 })
        .isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('2\\mathrm{e} - 4', { mode: 'numeric', expectedNumeric: expectedMinus4 })
        .isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('2e + 1', { mode: 'numeric', expectedNumeric: 2 * Math.E + 1 }).isCorrect,
      true
    );

    // Tight scientific notation must still parse as 10^exp
    assert.equal(evaluateLatexNumber('2e-4'), 0.0002);
    assert.equal(evaluateLatexNumber('2.5e-2'), 0.025);
    assert.equal(evaluateLatexNumber('1.20e+3'), 1200);

    // Brace-less \frac\pi2 and \sqrt\pi
    const halfPi = evaluateLatexNumber('\\frac\\pi2');
    assert.ok(halfPi !== null && Math.abs(halfPi - Math.PI / 2) < 1e-12);
    const sqrtPi = evaluateLatexNumber('\\sqrt\\pi');
    assert.ok(sqrtPi !== null && Math.abs(sqrtPi - Math.sqrt(Math.PI)) < 1e-12);
  });

  it('evaluates shifted, negative, and unit-interval symbolic domains cleanly', () => {
    assert.equal(
      checkMathAnswer('\\ln(x-10)', {
        mode: 'symbolic',
        expectedLatex: '\\ln(-10+x)',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('\\ln(-x)', {
        mode: 'symbolic',
        expectedLatex: '\\ln(-1*x)',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('\\sqrt{1-x^2}', {
        mode: 'symbolic',
        expectedLatex: '(1-x^2)^{1/2}',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('\\ln(-x)', {
        mode: 'symbolic',
        expectedLatex: '\\ln(-2x)',
        symbolicVariables: ['x'],
      }).isCorrect,
      false
    );
  });

  it('supports trig/function powers and multi-arg commas without decimal corruption', () => {
    assert.equal(
      checkMathAnswer('\\sin^2(x)', {
        mode: 'symbolic',
        expectedLatex: '1-\\cos^2(x)',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('\\cos^3(x)', {
        mode: 'symbolic',
        expectedLatex: '(\\cos(x))^3',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );
    assert.equal(
      checkMathAnswer('\\tan^2(x)', {
        mode: 'symbolic',
        expectedLatex: '\\frac{\\sin^2(x)}{\\cos^2(x)}',
        symbolicVariables: ['x'],
      }).isCorrect,
      true
    );
    assert.equal(checkMathAnswer('binom(5,2)', { mode: 'numeric', expectedNumeric: 10 }).isCorrect, true);
    assert.equal(checkMathAnswer('nthRoot(8,3)', { mode: 'numeric', expectedNumeric: 2 }).isCorrect, true);
  });

  it('handles Unicode superscripts, pure powers of 10, and exponent-adjusted decimals in countSigFigs', () => {
    const uni = countSigFigs('3,02 × 10⁻⁴');
    assert.equal(uni.sigFigs, 3);
    assert.equal(uni.decimals, 6);
    assert.equal(uni.normalizedNumber, 0.000302);

    const pow10 = countSigFigs('10^{-4}');
    assert.equal(pow10.sigFigs, 1);
    assert.equal(pow10.decimals, 4);
    assert.equal(pow10.normalizedNumber, 0.0001);

    const sciPos = countSigFigs('1,23e2');
    assert.equal(sciPos.sigFigs, 3);
    assert.equal(sciPos.decimals, 0);
    assert.equal(sciPos.normalizedNumber, 123);

    const sciNegDec = countSigFigs('1,2e3');
    assert.equal(sciNegDec.sigFigs, 2);
    assert.equal(sciNegDec.decimals, -2);
    assert.equal(sciNegDec.normalizedNumber, 1200);

    const sciSmall = countSigFigs('3,20e-4');
    assert.equal(sciSmall.sigFigs, 3);
    assert.equal(sciSmall.decimals, 6);
    assert.equal(sciSmall.normalizedNumber, 0.00032);
  });
});
