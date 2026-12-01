# PROMPT DE REPRISE — Plateforme de révision du Bac (à coller dans une nouvelle discussion)

Tu reprends un projet **en cours**. Ne repars pas de zéro : lis ce document, inspecte l'existant, puis continue exactement où ça s'est arrêté. Réponds en français, de façon concise.

## 0. AUTONOMIE TOTALE (priorité absolue)
- **Ne me pose AUCUNE question et n'attends AUCUNE validation** entre les étapes. Enchaîne tout le plan, du chapitre pilote jusqu'au rapport final, sans t'arrêter.
- Quand un choix est ambigu, **décide toi-même** avec la meilleure option raisonnable, note la décision dans `DECISIONS.md` (une ligne) et continue.
- Ne t'arrête que si : (a) tout est terminé, ou (b) un blocage technique impossible à contourner (quota épuisé, accès réseau refusé). Dans ce cas, écris l'état exact dans `REPRISE.md` et dis-le en une phrase.
- Ne demande pas de confirmation avant de créer/modifier des fichiers, lancer `npm`, `git commit` ou des recherches web : fais-le.
- Pas de messages d'avancement longs : un résumé de 2-3 lignes à la fin de chaque chapitre suffit, puis passe au suivant immédiatement.
- Les décisions déjà prises (Maths + Physique-Chimie uniquement, Philo/Histoire « bientôt », vraies annales avec lien ou « type Bac original ») sont **définitives** : ne les remets pas en question.
- Si la session est longue : poursuis chapitre après chapitre jusqu'au bout. Recommander `/goal` à l'utilisateur est inutile, applique simplement cette règle.

## 0 bis. Règles de travail
- Projet : `/Volumes/SSD-EXT/Antigravity/bac-revision` (workspace `/Volumes/SSD-EXT/Antigravity`). Git initialisé, un commit `M1: fondations (reprise)`.
- Cours sources de l'élève : `/Volumes/SSD-EXT/Antigravity/LGF` (ne pas modifier).
- Référence UX d'entraînement : `/Volumes/SSD-EXT/Telechargements/mathtrain_entra_nement_terminale_sp_style_mathlive.html` (à lire pour s'en inspirer).
- Économise le quota : petits lots, un chapitre à la fois, ne relis pas de gros fichiers inutilement.
- Après chaque étape : `npm run typecheck`, `npm test`, `npm run validate:content`, puis `npm run build` ; commit git.

## 1. Objectif
Plateforme web **statique** de révision du Bac (Terminale Générale) pour l'élève et ses camarades. **Périmètre actuel : Mathématiques et Physique-Chimie uniquement**, pour les chapitres présents dans `LGF`. Philosophie et Histoire (tronc commun) sont **reportées** : elles restent visibles sur l'accueil avec la mention « bientôt », sans contenu.

### Cahier des charges
- **Design « Minimaliste Focus »** (Linear/Notion/Craft) : mode clair (blanc cassé, encre profonde), mode sombre (ardoise douce, jamais noir pur), pastille/bordure fine discrète par matière, typo soignée pour la lecture longue et les formules, ombres légères, transitions douces.
- **Stack** : Next.js (App Router, TS), `output: 'export'`, Tailwind, Lucide React. Contenu dans `content/<matiere>/<chapitre>/` (`cours.md`, `quiz.json`, `flashcards.json`, `exercices.json`).
- **Sans compte** : progression, scores, flashcards maîtrisées, historique des contrôles en `localStorage`, avec export/import `.json`.
- **`/`** : 4 matières, progression par chapitre, dernier chapitre consulté, boutons Contrôle Blanc et Boîte à Outils.
- **`/matiere/[subject]/[chapter]`**, 4 onglets :
  1. **Cours & Fiche** : table des matières, **Mode Formulaire Express** (n'affiche que formules et définitions), callouts `:::definition`, `:::theoreme`, `:::methode`, `:::attention`, `:::formule` (formule + à quoi elle sert + unités SI + piège classique), `:::prerequis` (« Vu en Première »).
  2. **Quiz/QCM** : correction immédiate, explication détaillée (KaTeX), score enregistré.
  3. **Flashcards** : recto/verso fluide, `Espace` retourne, `1` À revoir, `2` Maîtrisé, filtre « À revoir ».
  4. **Exercices & Annales type Bac** : saisie `mathlive` (clavier visuel), UX MathTrain : enchaînement par notion/difficulté, vérification immédiate avec tolérance (`1/2` = `0.5`), indices dépliables un par un, corrigé étape par étape masquable, auto-évaluation.
- **`/controle`** : choix matière, chapitres, durée ; chronomètre en direct ; navigation libre entre questions ; bilan `/20` avec correction des erreurs ; historique sauvegardé.
- **`/outils`** : calculateur & entraîneur de chiffres significatifs ; convertisseur & mémo unités SI (préfixes 10⁻¹² à 10¹², `km/h↔m/s`, `L↔m³`, `eV↔J`, `°C↔K`) ; SOS « Vu en Première » ; Repères Philo ; Frise Histoire ; simulateur de note du Bac.
- **Transversal** : recherche globale `Ctrl/Cmd+K`, minuteur Pomodoro discret dans le header.

### Exigence forte : vraies annales du Bac
Utiliser uniquement de **vraies annales** (APMEP pour les maths, Labolycée pour la physique-chimie, sujets officiels), chacune **citée explicitement** (session/année, intitulé) avec un **lien cliquable** vers la source. Si un sujet n'est pas retrouvable ou vérifiable, **ne pas l'inventer** : marquer l'exercice « type Bac (original) » (`isAnnale: false`). Chaque exercice donne le « réflexe à avoir face à cette question » et une correction détaillée. Intégrer aussi les rappels « Vu en Première », et les formules avec leur usage et leurs unités.

## 2. ✅ Déjà fait (jalon M1 + Interfaces complètes + Chapitre pilote)
- **Interfaces 100 % fonctionnelles & buildées** :
  - Accueil (`/`) : progression par chapitre, dernier chapitre consulté, export/import `.json`, mention « Bientôt » pour Philo/Histoire.
  - Page chapitre (`/matiere/[subject]/[chapter]`) : 4 onglets complets (`Cours & Fiche` avec TOC + Mode Formulaire Express + Cours lu, `Quiz/QCM` avec correction KaTeX + record `/20`, `Flashcards` avec raccourcis `Espace`/`1`/`2` + filtres, `Exercices & Annales` avec MathLive + tolérance + indices progressifs + corrigé + auto-évaluation).
  - `/controle` : configuration multi-chapitres, chronomètre en direct, navigation libre, bilan `/20`, historique localStorage.
  - `/outils` : 6 onglets complets (Chiffres significatifs, Unités SI & pièges, SOS Première, 31 Repères Philo, Frise Histoire, Simulateur Bac 2026/2027).
- **Chapitres livrés & validés (12/12 complets)** :
  - Maths (5/5) : `suites`, `geometrie-espace`, `denombrement`, `limites-fonctions`, `schema-bernoulli`.
  - Physique-Chimie (7/7) : `acides-bases`, `methodes-physiques-analyse`, `methodes-chimiques-analyse`, `newton`, `champ-uniforme`, `sons-doppler`, `diffraction-interferences`.
- **Catalogue d'annales** : `annales_catalog.md` créé (8 annales officielles APMEP / Labolycée vérifiées avec liens cliquables, autres exercices en `isAnnale: false`).
- **Fondations M1** : Config Next.js 16 export statique, Tailwind, KaTeX, MathLive, `src/lib/*`, `scripts/validate-content.mjs`, 25 tests unitaires verts.

## 3. 🟡 Presque fini (squelettes à compléter)
- `src/app/page.tsx` : affiche matières et chapitres, mais **sans barre de progression, sans « dernier chapitre consulté »**, sans mention « bientôt » claire pour Philo/Histoire.
- `src/app/matiere/[subject]/[chapter]/page.tsx` : affiche seulement le cours compilé. **Manque** : onglets, table des matières, Mode Formulaire Express.
- `src/app/controle/page.tsx` et `src/app/outils/page.tsx` : simples pages d'intro ; la logique existe dans `src/lib`, **l'interface reste à faire**.
- `MathFieldInput` existe, mais n'est branché nulle part.

## 4. ❌ Pas commencé
- **Le dossier `content/` n'existe pas** : aucun cours, quiz, flashcards ni exercices.
- **Catalogue d'annales** (liens vérifiés) : à produire (`annales_catalog.md`).
- Interfaces : onglets Quiz, Flashcards (raccourcis clavier), Exercices (MathLive, indices, corrigé, auto-évaluation), `/controle` (chrono + bilan), les 5 modules de `/outils`.
- Tests dans un navigateur (KaTeX, MathLive, onglets, localStorage/export, Cmd+K, `/controle`, `/outils`).

## 5. Cours à traiter dans `LGF` (lire les PDF pour les titres exacts)
> Les PDF de Physique-Chimie sont mal lisibles en extraction brute (pas de `pdftotext`). Pour lire un PDF : essayer `pdftotext` (à installer), `mdls`, ou lire le fichier directement avec l'outil de lecture. À défaut, s'appuyer sur les titres de fichiers et le programme officiel.

**Mathématiques** — `LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/` :
1. `Chapitre 1 - Suites` (Leçon, Exercices, Exercices corrigés, S1/S2/S3)
2. `Chapitre 2 - Géométrie dans l'espace`
3. `Chapitre 3 - Dénombrement`
4. `Chapitre 4 - Limites de Fonctions`
5. `Chapitre 5 - Schéma de Bernoulli`
+ `DS et Interros` (devoirs avec corrigés, bonne source d'exercices). Autres PDF dans `Mathématique/Mathématique/` (dont le programme officiel `mstsspe_2020...pdf`).

**Physique-Chimie** — `LGF/document/Physique Chimie/Physique Chimie/` (titres d'après les noms de fichiers) :
- Chapitre 0 : (à identifier : rappels/introduction)
- Chapitre 1 : Acides et bases, mesure de pH
- Chapitre 2 : Méthodes physiques d'analyse (spectres, dosage par étalonnage)
- Chapitre 3 : Méthodes chimiques d'analyse (titrages, dont conductimétrique)
- Chapitre 11 : Mouvement et deuxième loi de Newton (satellite Galileo)
- Chapitre 12 : Mouvement dans un champ uniforme (primitives)
- Chapitre 17 : Sons et effet Doppler (sujets type Bac 1 et 2)
- Chapitre 18 : Diffraction et interférences

Slugs conseillés : `suites`, `geometrie-espace`, `denombrement`, `limites-fonctions`, `schema-bernoulli` ; `acides-bases`, `methodes-physiques-analyse`, `methodes-chimiques-analyse`, `newton`, `champ-uniforme`, `sons-doppler`, `diffraction-interferences`.

## 6. Plan de reprise (dans l'ordre)
1. **Audit** : `git status`, `npm install` si besoin, `npm test`, `npm run build`.
2. **Chapitre pilote** : rédiger complètement **un chapitre de Maths (Suites)** pour valider le format, avec `validate:content`.
3. **Interfaces de la page chapitre** : onglets, table des matières, Formulaire Express, Quiz, Flashcards (raccourcis), Exercices (MathLive + indices + corrigé + auto-évaluation), en sauvegardant dans `useStorage`.
4. **Accueil** : progression par chapitre, dernier chapitre, « bientôt » pour Philo/Histoire.
5. **Catalogue d'annales** : recherche web (APMEP, Labolycée) par chapitre, URL vérifiées, puis `annales_catalog.md`.
6. **Contenu des autres chapitres** (un par un) : `cours.md` riche avec tous les callouts (dont `:::prerequis` et `:::formule` complets), ≥10 questions de quiz expliquées, ≥15 flashcards, exercices avec annales citées + liens, indices, corrigés détaillés. Valider après chaque chapitre.
7. **`/controle`** puis **`/outils`** (interfaces).
8. **Vérification finale** : build sans erreur, toutes les routes générées, test navigateur de base. Rapport final : chapitres livrés, annales avec liens, limites connues.

## 7. Aucune question à poser
Tout est déjà décidé : Philosophie et Histoire restent reportées ; le chapitre pilote (Suites) n'a pas besoin de validation, enchaîne directement avec les autres chapitres.
