# Bac Révision — Terminale Générale

Plateforme statique de révision du Baccalauréat (Next.js App Router, export statique `output: 'export'`, KaTeX, MathLive, Tailwind CSS v4).

## Scripts principaux

```bash
npm run dev              # Serveur local de développement
npm run typecheck        # Vérification TypeScript
npm test                 # Tests unitaires (node:test via tsx)
npm run validate:content # Validation Markdown + KaTeX de tous les chapitres
npm run build:ghpages    # Build production + synchronisation vers la racine pour GitHub Pages
```

## Convention obligatoire pour tout nouveau chapitre

Tout futur chapitre ajouté dans `content/<matiere>/<chapterSlug>/` doit respecter la structure suivante :

1. **Fichiers du chapitre** dans `content/<matiere>/<chapterSlug>/` :
   - `cours.md` (frontmatter complet + section `## À connaître PAR CŒUR vs Donné au contrôle / au Bac`)
   - `quiz.json`
   - `flashcards.json`
   - `exercices.json`
2. **Générateurs d'exercices de tête (obligatoire)** dans `src/lib/mental-math/` :
   - Ajouter **au moins 2 générateurs aléatoires sans calculatrice** dans le module de la matière correspondante (`maths.ts`, `physique-chimie.ts`, `humanities.ts` ou `premiere.ts`), en utilisant exactement le même `subject` et `chapterSlug`.
   - Chaque générateur doit produire des **nombres propres** (résolubles de tête en 30–60 s, sans cas triviaux `0`/`1`) et inclure une `mentalTip` (astuce de calcul mental).
   - Le chapitre apparaît **automatiquement** dans l'onglet **Exos de tête** (`/exos-de-tete/`) et dans le mode **Mélange (Tous les chapitres)** sans modifier l'interface.
3. **Vérification automatique** :
   - `npm test` échoue automatiquement si un chapitre présent dans `content/` n'a pas au moins 2 générateurs dans `src/lib/mental-math/registry.ts` ou si un générateur produit du KaTeX invalide.
