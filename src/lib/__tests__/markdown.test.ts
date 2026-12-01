import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { compileCourseMarkdown, extractCourseSearchEntries } from '@/lib/markdown';

const SAMPLE_COURSE = `---
title: "Suites numériques et récurrence"
subject: "mathematiques"
chapterSlug: "suites"
chapterNumber: 1
subtitle: "Convergence et suites majorées"
estimatedMinutes: 35
sourceScope: "lgf"
prerequisites:
  - "Suites géométriques (1re)"
keyNotions:
  - "Récurrence"
  - "Convergence monotone"
sourceDocs:
  - "LGF/Chapitre 1/Lecon.pdf"
---

## Raisonnement par récurrence

Soit la fonction f:x \\mapsto x^2 et la notation Remarque:suite dans le texte.

::attention-isolee

:::prerequis[Rappels de Première]
Une suite géométrique vérifie $u_{n+1} = q \\cdot u_n$.
:::

:::definition[Suite majorée]
Une suite $(u_n)$ est majorée s'il existe $M \\in \\mathbb{R}$ tel que $u_n \\le M$.
:::

:::theoreme[Convergence monotone]
Toute suite croissante et majorée converge vers une limite finie $\\ell$.
:::

:::methode[Initialisation et hérédité]
Vérifier $P(n_0)$, puis supposer $P(n)$ vraie pour prouver $P(n+1)$.
:::

:::attention[Division par zéro]
Ne jamais diviser par $u_n - \\ell$ sans prouver $u_n \\neq \\ell$.
:::

### Formule clé des sommes

:::formule[Somme des termes géométriques]{usage="Calculer $S_n = \\sum_{k=0}^n q^k$" units="Sans unité" trap="Oublier le cas $q = 1$"}
$$S_n = u_0 \\frac{1 - q^{n+1}}{1 - q}$$
:::
`;

describe('markdown pipeline', () => {
  it('compiles all 6 callouts, enriched formula metadata, TOC, and preserves French colons', async () => {
    const compiled = await compileCourseMarkdown(SAMPLE_COURSE);

    assert.equal(compiled.frontmatter.title, 'Suites numériques et récurrence');
    assert.equal(compiled.frontmatter.sourceScope, 'lgf');
    assert.deepEqual(compiled.katexErrors, []);

    assert.equal(compiled.calloutCounts.definition, 1);
    assert.equal(compiled.calloutCounts.theoreme, 1);
    assert.equal(compiled.calloutCounts.methode, 1);
    assert.equal(compiled.calloutCounts.attention, 1);
    assert.equal(compiled.calloutCounts.formule, 1);
    assert.equal(compiled.calloutCounts.prerequis, 1);

    assert.equal(compiled.toc.length, 2);
    assert.equal(compiled.toc[0].level, 2);
    assert.equal(compiled.toc[0].id, 'raisonnement-par-récurrence');
    assert.equal(compiled.toc[1].level, 3);
    assert.equal(compiled.toc[1].id, 'formule-clé-des-sommes');
    assert.ok(compiled.html.includes(`id="${compiled.toc[0].id}"`));
    assert.ok(compiled.html.includes(`id="${compiled.toc[1].id}"`));

    // French colon textDirective and leafDirective must not vanish
    assert.ok(compiled.html.includes('f:x'), 'f:x should remain in HTML');
    assert.ok(compiled.html.includes('Remarque:suite'), 'Remarque:suite should remain in HTML');
    assert.ok(compiled.html.includes('::attention-isolee'), 'leafDirective should remain as paragraph');

    // Callout contract attributes & enriched formula grid
    assert.ok(compiled.html.includes('data-callout-type="formule"'));
    assert.ok(compiled.html.includes('class="callout-badge"'));
    assert.ok(compiled.html.includes('class="callout-body"'));
    assert.ok(compiled.html.includes('class="formula-meta-grid"'));
    assert.ok(compiled.html.includes('data-formula-meta="usage"'));
    assert.ok(compiled.html.includes('data-formula-meta="units"'));
    assert.ok(compiled.html.includes('data-formula-meta="trap"'));
    // Inline math inside formula metadata attributes compiled by KaTeX
    assert.ok(compiled.html.includes('class="katex"'));
  });

  it('collects KaTeX syntax errors instead of throwing', async () => {
    const badMd = `---\ntitle: "Test"\nsubject: "mathematiques"\nchapterSlug: "test"\n---\n\n$$\\frac{1}{$$\n`;
    const compiled = await compileCourseMarkdown(badMd);
    assert.ok(compiled.katexErrors.length > 0);
  });

  it('extracts unified SearchIndexItem entries with matching anchor hrefs', async () => {
    const entries = await extractCourseSearchEntries(SAMPLE_COURSE, 'mathematiques', 'suites');
    const kinds = new Set(entries.map((e) => e.kind));
    assert.ok(kinds.has('chapter'));
    assert.ok(kinds.has('heading'));
    assert.ok(kinds.has('definition'));
    assert.ok(kinds.has('formule'));

    const formulaEntry = entries.find((e) => e.kind === 'formule');
    assert.ok(formulaEntry);
    assert.equal(
      formulaEntry.href,
      '/matiere/mathematiques/suites/#callout-somme-des-termes-géométriques'
    );
  });
});
