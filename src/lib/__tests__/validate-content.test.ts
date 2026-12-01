import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it } from 'node:test';

const PROJECT_ROOT = process.cwd();
const VALIDATE_SCRIPT = path.join(PROJECT_ROOT, 'scripts', 'validate-content.mjs');

function runValidateInTempChapter(mutate: (chapterDir: string) => void): {
  ok: boolean;
  output: string;
} {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-rev-val-'));
  try {
    const chapterDir = path.join(tmpDir, 'content', 'mathematiques', 'suites');
    fs.mkdirSync(chapterDir, { recursive: true });

    fs.writeFileSync(
      path.join(chapterDir, 'cours.md'),
      `---
title: "Suites numériques"
subject: "mathematiques"
chapterSlug: "suites"
chapterNumber: 1
subtitle: "Limites"
estimatedMinutes: 20
sourceScope: "lgf"
sourceDocs:
  - "LGF/suites.pdf"
---

## Limites

:::formule[Somme]{usage="Calculer $S_n$" units="Sans unité" trap="Attention à $n+1$"}
$$S_n = \\frac{n(n+1)}{2}$$
:::
`,
      'utf8'
    );

    fs.writeFileSync(
      path.join(chapterDir, 'quiz.json'),
      JSON.stringify({
        subject: 'mathematiques',
        chapterSlug: 'suites',
        questions: [
          {
            id: 'q1',
            type: 'numeric',
            notion: 'Suites',
            difficulty: 'facile',
            prompt: 'Calculer $\\frac{1}{2}$',
            expectedNumeric: 0.5,
            expectedDisplay: '$\\frac{1}{2}$',
            expectedLatex: '\\frac{1}{2}',
            explanation: 'Simple : $\\frac{1}{2} = 0{,}5$.',
          },
        ],
      }),
      'utf8'
    );

    fs.writeFileSync(
      path.join(chapterDir, 'flashcards.json'),
      JSON.stringify({
        subject: 'mathematiques',
        chapterSlug: 'suites',
        cards: [
          {
            id: 'fc1',
            notion: 'Suites',
            category: 'formule',
            front: 'Limite de $q^n$ pour $|q| < 1$ ?',
            back: '$0$',
          },
        ],
      }),
      'utf8'
    );

    fs.writeFileSync(
      path.join(chapterDir, 'exercices.json'),
      JSON.stringify({
        subject: 'mathematiques',
        chapterSlug: 'suites',
        exercices: [
          {
            id: 'ex1',
            title: 'Suite arithmético-géométrique',
            notion: 'Suites',
            difficulty: 'bac',
            estimatedMinutes: 15,
            isAnnale: true,
            annale: {
              session: 'Métropole',
              annee: 2024,
              titre: 'Exercice 1',
              sourceName: 'APMEP',
              sourceUrl: 'https://www.apmep.fr/IMG/pdf/Metropole_2024.pdf',
            },
            reflexeCle: 'Poser $v_n = u_n - \\ell$.',
            context: 'On considère $u_{n+1} = \\frac{1}{2} u_n + 1$.',
            parts: [
              {
                id: 'p1',
                label: '1.',
                prompt: 'Exprimer $u_n$ en fonction de $n$.',
                inputMode: 'mathlive',
                evalMode: 'symbolic',
                expectedLatex: '2-2^{-n}',
                expectedDisplay: '$2 - 2^{-n}$',
                hints: ['Utiliser $v_n$.'],
                solutionSteps: [{ title: 'Étape 1', content: '$v_n = v_0 (1/2)^n$' }],
              },
              {
                id: 'p2',
                label: '2.',
                prompt: 'Choisir la limite.',
                inputMode: 'mcq',
                choices: ['$2$', '$0$'],
                correctIndex: 0,
                expectedDisplay: '$2$',
                hints: ['$|1/2| < 1$'],
                solutionSteps: [{ title: 'Étape 1', content: 'Limite $2$.' }],
              },
            ],
          },
        ],
      }),
      'utf8'
    );

    mutate(chapterDir);

    try {
      const stdout = execFileSync(process.execPath, [VALIDATE_SCRIPT, '--min-chapters=1'], {
        cwd: tmpDir,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      return { ok: true, output: stdout };
    } catch (err) {
      const e = err as { stdout?: string; stderr?: string };
      return { ok: false, output: `${e.stdout ?? ''}\n${e.stderr ?? ''}` };
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

describe('scripts/validate-content.mjs regression checks', () => {
  it('accepts a valid synthetic chapter', () => {
    const res = runValidateInTempChapter(() => {});
    assert.equal(res.ok, true, res.output);
  });

  it('rejects broken KaTeX in quiz.json expectedDisplay and expectedLatex', () => {
    const badDisplay = runValidateInTempChapter((dir) => {
      const p = path.join(dir, 'quiz.json');
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      data.questions[0].expectedDisplay = '$\\frac{1}{$';
      fs.writeFileSync(p, JSON.stringify(data));
    });
    assert.equal(badDisplay.ok, false);
    assert.ok(badDisplay.output.includes('expectedDisplay'));

    const badLatex = runValidateInTempChapter((dir) => {
      const p = path.join(dir, 'quiz.json');
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      data.questions[0].expectedLatex = '\\frac{1}{';
      fs.writeFileSync(p, JSON.stringify(data));
    });
    assert.equal(badLatex.ok, false);
    assert.ok(badLatex.output.includes('expectedLatex'));
  });

  it('rejects broken KaTeX in exercices.json part.choices[] and symbolic expectedLatex', () => {
    const badChoices = runValidateInTempChapter((dir) => {
      const p = path.join(dir, 'exercices.json');
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      data.exercices[0].parts[1].choices = ['$\\frac{1}{$', '$0$'];
      fs.writeFileSync(p, JSON.stringify(data));
    });
    assert.equal(badChoices.ok, false);
    assert.ok(badChoices.output.includes('choices[0]'));

    const badSymbolic = runValidateInTempChapter((dir) => {
      const p = path.join(dir, 'exercices.json');
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      data.exercices[0].parts[0].expectedLatex = '\\frac{1}{';
      fs.writeFileSync(p, JSON.stringify(data));
    });
    assert.equal(badSymbolic.ok, false);
    assert.ok(badSymbolic.output.includes('expectedLatex'));
  });

  it('rejects bare "https://" or invalid hostnames in annale.sourceUrl', () => {
    const bareHttps = runValidateInTempChapter((dir) => {
      const p = path.join(dir, 'exercices.json');
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      data.exercices[0].annale.sourceUrl = 'https://';
      fs.writeFileSync(p, JSON.stringify(data));
    });
    assert.equal(bareHttps.ok, false);

    const noTldHost = runValidateInTempChapter((dir) => {
      const p = path.join(dir, 'exercices.json');
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      data.exercices[0].annale.sourceUrl = 'https://localhost/test';
      fs.writeFileSync(p, JSON.stringify(data));
    });
    assert.equal(noTldHost.ok, false);
  });
});
