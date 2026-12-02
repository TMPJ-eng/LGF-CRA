---
title: "Combinatoire et dénombrement"
subject: mathematiques
chapterSlug: denombrement
chapterNumber: 3
subtitle: "Principes additif et multiplicatif, k-uplets avec ou sans répétition, permutations, combinaisons, triangle de Pascal, binôme et dénombrement de parties"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Ensembles finis, réunion, intersection et complémentaire (Seconde / Première)"
  - "Arbres de dénombrement (Première)"
keyNotions:
  - "Principe additif et principe multiplicatif"
  - "k-uplets (avec répétition) : n^k"
  - "Arrangements (sans répétition) et permutations n!"
  - "Combinaisons C(n, k)"
  - "Symétrie et relation de Pascal"
  - "Nombre de parties 2^n et passage au complémentaire"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 3 - Dénombrement/T.C3 - 0.1 Leçon.pdf"
---

## 1. Ensembles finis, principes additif et multiplicatif

:::prerequis[Vu en Première]
Le **cardinal** d'un ensemble fini $E$, noté $\mathrm{Card}(E)$ ou $|E|$, est son nombre d'éléments ($\mathrm{Card}(\emptyset) = 0$).
Pour deux ensembles $A$ et $B$ **quelconques** (non nécessairement disjoints) :
$$\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$$
:::

:::theoreme[Principes additif et multiplicatif]
- **Principe additif (disjonction de cas)** : Si $A_1, \dots, A_p$ sont **deux à deux disjoints** ($A_i \cap A_j = \emptyset$ pour $i \ne j$), alors :
$$\mathrm{Card}(A_1 \cup \dots \cup A_p) = \mathrm{Card}(A_1) + \dots + \mathrm{Card}(A_p)$$
- **Principe multiplicatif (étapes successives)** : Le produit cartésien $E_1 \times \dots \times E_p$ (listes ordonnées $(x_1, \dots, x_p)$ avec $x_i \in E_i$) a pour cardinal :
$$\mathrm{Card}(E_1 \times \dots \times E_p) = \mathrm{Card}(E_1) \times \dots \times \mathrm{Card}(E_p)$$

*Exemple :* Un menu propose 3 entrées, 4 plats et 2 desserts $\implies 3 \times 4 \times 2 = 24$ menus possibles (principe multiplicatif). Si on choisit soit une entrée soit un dessert en plus du plat : $(3 + 2) \times 4 = 20$ choix (additif puis multiplicatif).
:::

## 2. Quand l'ordre compte : $k$-uplets, arrangements et permutations

:::formule[$k$-uplets avec répétition (tirage successif AVEC remise)]{usage="Compter les codes, mots de passe, résultats de $k$ lancers de dé ou tirages successifs avec remise parmi $n$ éléments" units="Entier naturel" trap="Ne pas inverser $n^k$ et $k^n$ ! $n$ = nombre de choix possibles à chaque étape ; $k$ = nombre d'étapes (longueur de la liste)"}
$$\mathrm{Card}(E^k) = n^k$$
*Exemple :* Nombre de codes PIN à $4$ chiffres ($k=4$) parmi $10$ chiffres ($n=10$) : $10^4 = 10\,000$.
:::

:::formule[Arrangements et permutations (tirage successif SANS remise)]{usage="Compter les podiums, classements, codes à caractères tous distincts et anagrammes de lettres toutes distinctes" units="Entier naturel ($0 \le k \le n$), avec $0! = 1$" trap="Ne jamais utiliser $A_n^k$ ou $n!$ si l'ordre des éléments choisis n'a aucune importance (main de cartes, comité sans rôles)"}
- **Arrangements** ($k$-uplets d'éléments distincts parmi $n$) :
$$A_n^k = n(n-1)(n-2)\cdots(n-k+1) = \dfrac{n!}{(n-k)!}$$
- **Permutations** ($k = n$, tous les éléments sont ordonnés) :
$$n! = n \times (n-1) \times \dots \times 2 \times 1$$

*Exemple :* Dans une course de $8$ athlètes, le nombre de podiums (1er, 2e, 3e) vaut $A_8^3 = 8 \times 7 \times 6 = 336$. Le nombre de classements complets des $8$ athlètes vaut $8! = 40\,320$.
:::

## 3. Quand l'ordre ne compte pas : combinaisons et triangle de Pascal

:::definition[Combinaison de $k$ éléments parmi $n$]
Une **combinaison** de $k$ éléments d'un ensemble $E$ à $n$ éléments est une **partie (sous-ensemble)** de $E$ contenant exactement $k$ éléments. Les éléments sont **distincts** et **non ordonnés** : $\{a, b, c\} = \{c, a, b\}$.
:::

:::formule[Nombre de combinaisons $\binom{n}{k}$]{usage="Compter les tirages simultanés, mains de cartes, comités sans rôle, chemins dans une grille ou dans un arbre de Bernoulli" units="Entier naturel ($0 \le k \le n$)" trap="Diviser par $k!$ supprime l'ordre des $k$ éléments choisis : si tu oublies $k!$, tu comptes des arrangements !"}
$$\binom{n}{k} = \dfrac{A_n^k}{k!} = \dfrac{n!}{k!(n-k)!}$$
Valeurs à connaître par cœur : $\binom{n}{0} = 1$, $\binom{n}{n} = 1$, $\binom{n}{1} = n$, $\binom{n}{2} = \dfrac{n(n-1)}{2}$.
:::

:::theoreme[Propriétés fondamentales des coefficients binomiaux]
Pour tous entiers $0 \le k \le n$ :
1. **Symétrie** : $\binom{n}{k} = \binom{n}{n-k}$ (*choisir $k$ éléments qu'on garde revient à choisir les $n-k$ qu'on laisse*).
2. **Relation de Pascal** ($1 \le k \le n-1$) : $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (*preuve combinatoire : fixer un élément $a$ ; soit $a$ est pris et on choisit $k-1$ autres parmi $n-1$, soit $a$ n'est pas pris et on en choisit $k$ parmi $n-1$*).
3. **Nombre total de parties** d'un ensemble à $n$ éléments :
$$\sum_{k=0}^{n} \binom{n}{k} = 2^n$$
*(Preuve : pour chaque élément de $E$, il y a 2 choix — le prendre ou non — donc $2 \times 2 \times \dots \times 2 = 2^n$ parties.)*
:::

## 4. Tableau de décision et pièges classiques au Bac

| Question clé | Répétitions autorisées ? | Modèle mathématique | Formule | Exemple type |
|---|---|---|---|---|
| **L'ordre compte** | **Oui** (avec remise) | $k$-uplet | $n^k$ | Code PIN, $k$ lancers de dé |
| **L'ordre compte** | **Non** (sans remise), $k < n$ | Arrangement | $\dfrac{n!}{(n-k)!}$ | Podium, bureau (président/trésorier) |
| **L'ordre compte** | **Non**, $k = n$ | Permutation | $n!$ | Ranger $n$ livres, anagramme |
| **L'ordre ne compte pas** | **Non** (simultané) | Combinaison | $\binom{n}{k} = \dfrac{n!}{k!(n-k)!}$ | Main de cartes, comité, grille |

:::methode[Dénombrer un tirage avec contrainte (« exactement » vs « au moins »)]
- **« Exactement $p$ éléments de type $A$ et $q$ de type $B$ »** : utiliser le **principe multiplicatif** sur deux combinaisons : $\binom{n_A}{p} \times \binom{n_B}{q}$.
- **« Au moins un élément de type $A$ »** : passer **systématiquement par le complémentaire** :
$$\mathrm{Card}(\text{au moins un } A) = \mathrm{Card}(\text{total}) - \mathrm{Card}(\text{aucun } A)$$
:::

:::attention[Erreur fatale à éviter sur « au moins un »]
Dans une urne de $5$ rouges et $4$ bleues, le nombre de tirages simultanés de $3$ boules contenant **au moins une rouge** n'est **PAS** $\binom{5}{1}\times\binom{8}{2} = 140$ (cela compte plusieurs fois les tirages à 2 ou 3 rouges !). Le bon calcul par complémentaire est $\binom{9}{3} - \binom{4}{3} = 84 - 4 = 80$.
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Principes additif et multiplicatif** : $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B) - \mathrm{Card}(A \cap B)$ (somme directe si disjoints) et $\mathrm{Card}(E_1 \times \dots \times E_p) = \mathrm{Card}(E_1) \times \dots \times \mathrm{Card}(E_p)$.
- **Les 4 modèles de dénombrement** : $k$-uplet avec répétition ($n^k$), arrangement sans répétition ($A_n^k = \frac{n!}{(n-k)!}$), permutation ($n!$, avec $0! = 1$), et combinaison sans ordre ($\binom{n}{k} = \frac{n!}{k!(n-k)!}$).
- **Valeurs remarquables des coefficients binomiaux** : $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$, $\binom{n}{2} = \frac{n(n-1)}{2}$.
- **Propriétés et démonstrations exigibles au Bac** : symétrie $\binom{n}{k} = \binom{n}{n-k}$, **relation de Pascal** $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (preuve combinatoire ou algébrique), et **nombre total de parties** d'un ensemble à $n$ éléments $\sum_{k=0}^{n} \binom{n}{k} = 2^n$.
- **Stratégies de dénombrement** : principe multiplicatif pour « exactement $p$ de type $A$ et $q$ de type $B$ » ($\binom{n_A}{p} \times \binom{n_B}{q}$) et **passage au complémentaire** pour « au moins un ».
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Modalités exactes du tirage ou du choix** (successif avec ou sans remise, simultané, postes distincts ou comité sans rôle) : toujours précisées dans l'énoncé pour identifier si l'ordre compte et si les répétitions sont autorisées.
- **Calculatrice en mode examen** : fonctions `nCr` ($\binom{n}{k}$), `nPr` ($A_n^k$) et `!` ($n!$) autorisées pour le calcul numérique (la formule littérale exacte doit néanmoins toujours figurer sur la copie).
- **Squelette d'algorithme / script Python** (ex. calcul de factorielle ou construction du triangle de Pascal) fourni lorsqu'une question d'algorithmique porte sur le dénombrement.
:::
