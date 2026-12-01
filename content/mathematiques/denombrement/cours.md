---
title: "Combinatoire et dénombrement"
subject: mathematiques
chapterSlug: denombrement
chapterNumber: 3
subtitle: "Principes additif et multiplicatif, k-uplets, arrangements, permutations, combinaisons et triangle de Pascal"
estimatedMinutes: 40
sourceScope: lgf
prerequisites:
  - "Ensembles finis, réunion et intersection (Seconde / Première)"
  - "Arbres de dénombrement (Première)"
keyNotions:
  - "Principe additif et multiplicatif"
  - "k-uplets (avec ou sans répétition)"
  - "Permutations et factorielle n!"
  - "Combinaisons"
  - "Relation de Pascal et symétrie"
  - "Nombre de parties d'un ensemble"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 3 - Dénombrement/T.C3 - 0.1 Leçon.pdf"
---

## Principes fondamentaux de dénombrement

:::prerequis[Vu en Première]
Le **cardinal** d'un ensemble fini $E$, noté $\mathrm{Card}(E)$ ou $|E|$, est le nombre d'éléments de $E$. Pour deux ensembles $A$ et $B$ quelconques : $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$.
:::

:::theoreme[Principes additif et multiplicatif]
- **Principe additif** : Si $A_1, \dots, A_p$ sont deux à deux disjoints, alors $\mathrm{Card}(A_1 \cup \dots \cup A_p) = \mathrm{Card}(A_1) + \dots + \mathrm{Card}(A_p)$.
- **Principe multiplicatif** : Pour des ensembles finis $E_1, \dots, E_p$, le produit cartésien vérifie $\mathrm{Card}(E_1 \times \dots \times E_p) = \mathrm{Card}(E_1) \times \dots \times \mathrm{Card}(E_p)$.
:::

## $k$-uplets, arrangements et permutations (ordre important)

:::formule[$k$-uplets avec répétition]{usage="Compter le nombre de tirages successifs AVEC remise (ou mots de longueur $k$ sur un alphabet de $n$ lettres)" units="Entier naturel (sans unité)" trap="Bien distinguer $n^k$ et $k^n$ : $n$ est le nombre de choix possibles à chaque étape, $k$ est le nombre d'étapes"}
Le nombre de $k$-uplets d'éléments d'un ensemble à $n$ éléments est :
$$n^k$$
:::

:::formule[Arrangements et permutations (sans répétition)]{usage="Compter le nombre de tirages successifs SANS remise (podiums, classements, anagrammes de lettres distinctes)" units="Entier naturel ; par convention $0! = 1$" trap="Ne pas utiliser les arrangements quand l'ordre ne compte pas (mains de cartes, comités)"}
- Nombre de **$k$-uplets d'éléments distincts** (arrangements) parmi $n$ ($0 \le k \le n$) :
$$A_n^k = n(n-1)\cdots(n-k+1) = \dfrac{n!}{(n-k)!}$$
- Nombre de **permutations** de $n$ éléments ($k = n$) :
$$n! = n \times (n-1) \times \dots \times 2 \times 1$$
:::

## Combinaisons et triangle de Pascal (ordre indifférent)

:::formule[Combinaisons $\binom{n}{k}$]{usage="Compter le nombre de sous-ensembles de $k$ éléments parmi $n$ (tirages simultanés, comités, chemins dans un arbre de Bernoulli)" units="Entier naturel ($0 \le k \le n$)" trap="Oublier de diviser par $k!$ revient à compter l'ordre (arrangements) au lieu des combinaisons"}
$$\binom{n}{k} = \dfrac{n!}{k!(n-k)!}$$
Valeurs remarquables : $\binom{n}{0} = 1$, $\binom{n}{n} = 1$, $\binom{n}{1} = n$, $\binom{n}{2} = \dfrac{n(n-1)}{2}$.
:::

:::theoreme[Symétrie, relation de Pascal et nombre de parties]
Pour tous entiers $0 \le k \le n$ :
1. **Symétrie** : $\binom{n}{k} = \binom{n}{n-k}$.
2. **Relation de Pascal** ($1 \le k \le n-1$) : $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$.
3. **Nombre de parties** d'un ensemble à $n$ éléments :
$$\sum_{k=0}^{n} \binom{n}{k} = 2^n$$
:::

:::methode[Choisir le bon outil en 2 questions]
1. **L'ordre compte-t-il ?**
   - **Non** (tirage simultané, équipe, sous-ensemble) $\implies$ **Combinaisons** $\binom{n}{k}$.
   - **Oui** (code, podium, tirage successif) $\implies$ question 2.
2. **Les répétitions sont-elles autorisées ?**
   - **Oui** (avec remise) $\implies$ **$k$-uplets** : $n^k$.
   - **Non** (sans remise) $\implies$ **Arrangements** $\frac{n!}{(n-k)!}$ (ou **$n!$** si $k = n$).
:::

:::attention[Compter « au moins un »]
Face à « au moins un élément vérifie la propriété », passe presque toujours par le **complémentaire** :
$$\mathrm{Card}(\text{au moins un}) = \mathrm{Card}(\text{total}) - \mathrm{Card}(\text{aucun})$$
:::
