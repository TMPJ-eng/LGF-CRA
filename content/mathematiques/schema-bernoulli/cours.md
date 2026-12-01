---
title: "Schéma de Bernoulli et loi binomiale"
subject: mathematiques
chapterSlug: schema-bernoulli
chapterNumber: 5
subtitle: "Épreuve et schéma de Bernoulli, loi binomiale B(n, p), espérance, variance, écart-type et recherche de seuil"
estimatedMinutes: 40
sourceScope: lgf
prerequisites:
  - "Probabilités conditionnelles et arbres pondérés (Première)"
  - "Variables aléatoires discrètes : espérance et variance (Première)"
  - "Coefficients binomiaux (Terminale Ch.3)"
keyNotions:
  - "Épreuve et loi de Bernoulli"
  - "Schéma de Bernoulli (indépendance)"
  - "Loi binomiale B(n, p)"
  - "Espérance, variance et écart-type"
  - "Probabilités cumulées et recherche de seuil"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 5 - Schéma de Bernoulli/T.C5 - 1.1 S1.pdf"
---

## Épreuve et schéma de Bernoulli

:::prerequis[Vu en Première]
Deux événements $A$ et $B$ sont **indépendants** lorsque $P(A \cap B) = P(A) \times P(B)$. Dans un arbre pondéré, la probabilité d'un chemin est le **produit** des probabilités portées sur ses branches.
:::

:::definition[Épreuve et schéma de Bernoulli]
- Une **épreuve de Bernoulli** de paramètre $p \in [0;1]$ est une expérience aléatoire n'ayant que **deux issues** : le **succès** $S$ (probabilité $p$) et l'**échec** $\overline{S}$ (probabilité $1-p$).
- Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de **$n$ épreuves de Bernoulli identiques et indépendantes**.
:::

:::methode[Justifier une loi binomiale au Bac (rédaction incontournable)]
Pour obtenir tous les points de justification, citer impérativement les **4 éléments** :
1. On répète **$n$ fois** une même épreuve de Bernoulli (succès $S$ de probabilité $p$) ;
2. de manière **identique et indépendante** (tirage avec remise ou population assez grande assimilée à un tirage avec remise) ;
3. $X$ compte le **nombre de succès** obtenus ;
4. Donc $X$ suit la loi binomiale $\mathcal{B}(n ; p)$.
:::

## Loi binomiale $\mathcal{B}(n ; p)$

:::formule[Loi de probabilité binomiale]{usage="Calculer la probabilité d'obtenir exactement $k$ succès lors de $n$ épreuves indépendantes" units="Probabilité sans unité comprise dans $[0;1]$" trap="Ne pas oublier le coefficient binomial $\binom{n}{k}$ devant $p^k(1-p)^{n-k}$ : il compte le nombre de chemins menant à $k$ succès !"}
Si $X \sim \mathcal{B}(n ; p)$, pour tout entier $k \in \{0, 1, \dots, n\}$ :
$$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$$
:::

:::formule[Espérance, variance et écart-type de $\mathcal{B}(n;p)$]{usage="Déterminer le nombre moyen de succès attendus et la dispersion autour de cette moyenne" units="Même unité que $X$ pour $E(X)$ et $\sigma(X)$" trap="L'écart-type est la RACINE CARRÉE de la variance : $\sigma(X) = \sqrt{np(1-p)}$, et non $np(1-p)$ !"}
$$E(X) = np \qquad ; \qquad V(X) = np(1 - p) \qquad ; \qquad \sigma(X) = \sqrt{np(1 - p)}$$
:::

## Probabilités cumulées et recherche de seuil

:::attention[Inégalités strictes vs larges sur une variable discrète]
Comme $X$ ne prend que des valeurs **entières** :
- $P(X \ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n$ (formule clé pour les recherches de seuil !).
- $P(X \ge k) = 1 - P(X \le k - 1)$ (et **non** $1 - P(X \le k)$ !).
- $P(X > k) = 1 - P(X \le k)$ et $P(X < k) = P(X \le k - 1)$.
:::

:::methode[Trouver le plus petit entier $n$ tel que $P(X \ge 1) \ge 0{,}99$]
1. Réécrire $P(X \ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n$.
2. Isoler la puissance : $1 - (1-p)^n \ge 0{,}99 \iff (1-p)^n \le 0{,}01$.
3. Résoudre avec la calculatrice (tableur) ou la fonction $\ln$ : $n \ln(1-p) \le \ln(0{,}01)$, puis **inverser le sens de l'inégalité** en divisant par $\ln(1-p) < 0$ :
$$n \ge \dfrac{\ln(0{,}01)}{\ln(1-p)}$$
:::
