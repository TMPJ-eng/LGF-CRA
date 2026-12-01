import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  computeBacSimulation,
  computeSigFigOperation,
  convertSiPrefix,
  convertTrapUnit,
  HISTOIRE_TIMELINE,
  PHILO_REPERES,
  SI_PREFIXES,
  SOS_PREMIERE_FICHES,
  UNIT_TRAPS,
} from '@/lib/outils-data';

describe('outils-data catalogs & helpers', () => {
  it('contains all 31 official Philosophie repères, Histoire themes 1..4, 6 SOS fiches, and SI prefixes', () => {
    assert.equal(PHILO_REPERES.length, 31);
    assert.equal(PHILO_REPERES[0].number, 1);
    assert.equal(PHILO_REPERES[30].number, 31);

    const themes = new Set(HISTOIRE_TIMELINE.map((e) => e.themeNumber));
    assert.deepEqual(Array.from(themes).sort(), [1, 2, 3, 4]);

    assert.equal(SOS_PREMIERE_FICHES.length, 6);
    assert.equal(SI_PREFIXES[0].exponent, -12);
    assert.equal(SI_PREFIXES[SI_PREFIXES.length - 1].exponent, 12);
    assert.equal(UNIT_TRAPS.length, 4);
  });

  it('computes sig figs for multiplication/division and addition/subtraction', () => {
    const mul = computeSigFigOperation('12,4', '0,032', 'mul');
    assert.equal(mul.ok, true);
    assert.equal(mul.targetSigFigs, 2);
    assert.equal(mul.formattedDecimal, '0,40');

    const add = computeSigFigOperation('15,24', '2,3', 'add');
    assert.equal(add.ok, true);
    assert.equal(add.targetDecimals, 1);
    assert.equal(add.formattedDecimal, '17,5');

    // Scientific notation exponent-adjusted decimal places
    const sciAdd = computeSigFigOperation('1,23e2', '4,5', 'add');
    assert.equal(sciAdd.ok, true);
    assert.equal(sciAdd.targetDecimals, 0);
    assert.equal(sciAdd.formattedDecimal, '128');

    const sciHundreds = computeSigFigOperation('1,2e3', '45', 'add');
    assert.equal(sciHundreds.ok, true);
    assert.equal(sciHundreds.targetDecimals, -2);
    assert.equal(sciHundreds.formattedDecimal, '1200');
    assert.equal(sciHundreds.formattedScientific, '1,2 × 10^3');

    // Exact decimal sign-aware half-up rounding (IEEE-754 & negative halves)
    const ieeeHalf = computeSigFigOperation('1,005', '0,00', 'add');
    assert.equal(ieeeHalf.ok, true);
    assert.equal(ieeeHalf.formattedDecimal, '1,01');

    const negHalf = computeSigFigOperation('-1,25', '0,0', 'add');
    assert.equal(negHalf.ok, true);
    assert.equal(negHalf.formattedDecimal, '-1,3');
  });

  it('converts SI prefixes and Bac trap units accurately', () => {
    assert.equal(convertSiPrefix(2.5, 3, -3), 2500000);
    assert.ok(Math.abs(convertTrapUnit('vitesse-kmh-ms', 90, 'forward') - 25) < 1e-9);
    assert.ok(Math.abs(convertTrapUnit('volume-l-m3', 250, 'forward') - 0.25) < 1e-9);
    assert.ok(Math.abs(convertTrapUnit('temperature-c-k', 20, 'forward') - 293.15) < 1e-9);
  });

  it('computes Bac 2026 & 2027 official coefficient simulations', () => {
    const grades2026 = {
      spe1: 16,
      spe2: 16,
      philo: 14,
      grand_oral: 16,
      francais_ecrit: 14,
      francais_oral: 15,
      spe_abandonnee: 15,
      histoire_geo: 14,
      lva: 15,
      lvb: 14,
      ens_sci: 15,
      eps: 16,
      emc: 15,
    };
    const res2026 = computeBacSimulation(2026, grades2026);
    assert.equal(res2026.totalCoeffs, 100);
    assert.equal(res2026.status, 'Admis');
    assert.equal(res2026.mention, 'Bien');

    const res2027 = computeBacSimulation(2027, { ...grades2026, maths_anticipe: 16 });
    assert.equal(res2027.totalCoeffs, 100);
    assert.equal(res2027.status, 'Admis');
  });

  it('never rounds Bac average20 upward across admission or mention boundaries', () => {
    const uniform = (g: number) => ({
      spe1: g,
      spe2: g,
      philo: g,
      grand_oral: g,
      francais_ecrit: g,
      francais_oral: g,
      spe_abandonnee: g,
      histoire_geo: g,
      lva: g,
      lvb: g,
      ens_sci: g,
      eps: g,
      emc: g,
    });

    const b8 = computeBacSimulation(2026, { ...uniform(8), emc: 7.95 });
    assert.equal(b8.average20, 7.99);
    assert.equal(b8.status, 'Ajourné');
    assert.equal(b8.mention, 'Non admis');

    const b10 = computeBacSimulation(2026, { ...uniform(10), emc: 9.95 });
    assert.equal(b10.average20, 9.99);
    assert.equal(b10.status, 'Rattrapage');
    assert.equal(b10.mention, 'Non admis');

    const b12 = computeBacSimulation(2026, { ...uniform(12), emc: 11.95 });
    assert.equal(b12.average20, 11.99);
    assert.equal(b12.status, 'Admis');
    assert.equal(b12.mention, 'Sans mention');

    const b14 = computeBacSimulation(2026, { ...uniform(14), emc: 13.95 });
    assert.equal(b14.average20, 13.99);
    assert.equal(b14.mention, 'Assez Bien');

    const b16 = computeBacSimulation(2026, { ...uniform(16), emc: 15.95 });
    assert.equal(b16.average20, 15.99);
    assert.equal(b16.mention, 'Bien');

    const b18 = computeBacSimulation(2026, { ...uniform(18), emc: 17.95 });
    assert.equal(b18.average20, 17.99);
    assert.equal(b18.mention, 'Très Bien');

    const exact10 = computeBacSimulation(2026, uniform(10));
    assert.equal(exact10.average20, 10);
    assert.equal(exact10.status, 'Admis');
  });
});
