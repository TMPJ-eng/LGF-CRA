---
title: "Limites de fonctions et asymptotes"
subject: mathematiques
chapterSlug: limites-fonctions
chapterNumber: 4
subtitle: "Limites en l'infini et en un réel, asymptotes horizontales et verticales, opérations, formes indéterminées, composition, croissances comparées et théorèmes de comparaison"
estimatedMinutes: 50
sourceScope: lgf
prerequisites:
  - "Fonction exponentielle, dérivée et variations (Première)"
  - "Limites de suites et théorème des gendarmes (Terminale Ch.1)"
keyNotions:
  - "Limites en l'infini et en un réel (droite/gauche)"
  - "Asymptotes horizontales et verticales"
  - "Opérations sur les limites et 4 formes indéterminées"
  - "Croissances comparées avec l'exponentielle"
  - "Limite d'une fonction composée"
  - "Théorèmes de comparaison et des gendarmes"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 4 - Limites de Fonctions/T.C4 - 0.1 Leçon.pdf"
---

## 1. Limites en $\pm\infty$, en un réel $a$ et asymptotes

:::prerequis[Vu en Première]
La fonction exponentielle $x \mapsto \mathrm{e}^x$ est définie, dérivable et **strictement positive** sur $\mathbb{R}$, avec $\mathrm{e}^0 = 1$, $\mathrm{e}^{a+b} = \mathrm{e}^a\mathrm{e}^b$, $\mathrm{e}^{-x} = \dfrac{1}{\mathrm{e}^x}$ et $(\mathrm{e}^{u})' = u'\mathrm{e}^u$.
:::

:::definition[Interprétation géométrique : asymptotes]
Soit $\mathcal{C}_f$ la courbe représentative de $f$ dans un repère :
- **Asymptote horizontale** : Si $\lim_{x \to +\infty} f(x) = \ell$ (ou en $-\infty$), avec $\ell \in \mathbb{R}$, alors la droite horizontale d'équation **$y = \ell$** est **asymptote horizontale** à $\mathcal{C}_f$ au voisinage de $+\infty$ (ou $-\infty$).
- **Asymptote verticale** : Si $\lim_{x \to a^+} f(x) = \pm\infty$ ou $\lim_{x \to a^-} f(x) = \pm\infty$, alors la droite verticale d'équation **$x = a$** est **asymptote verticale** à $\mathcal{C}_f$.
- **Position relative** par rapport à l'asymptote $y = \ell$ : étudier le signe de $f(x) - \ell$. Si $f(x) - \ell > 0$, $\mathcal{C}_f$ est **au-dessus** de l'asymptote.
:::

:::attention[Limite à droite ($a^+$) et limite à gauche ($a^-$)]
Quand le dénominateur $D(x)$ tend vers $0$ tandis que le numérateur $N(x)$ tend vers un réel non nul $\ell \ne 0$, il faut **obligatoirement faire un tableau de signes de $D(x)$** pour distinguer $0^+$ et $0^-$ !

*Exemple :* Pour $f(x) = \dfrac{-3}{x - 2}$ :
- Quand $x \to 2^+$ ($x > 2$), $x - 2 \to 0^+$, donc $\lim_{x \to 2^+} f(x) = -\infty$ (car $-3 < 0$).
- Quand $x \to 2^-$ ($x < 2$), $x - 2 \to 0^-$, donc $\lim_{x \to 2^-} f(x) = +\infty$.
La droite $x = 2$ est asymptote verticale.
:::

## 2. Limites de référence et croissances comparées

:::formule[Limites de la fonction exponentielle et croissances comparées]{usage="Lever les formes indéterminées mêlant $x^n$ et $\mathrm{e}^x$ en $+\infty$ et en $-\infty$" units="Sans unité ($n \in \mathbb{N}^*$)" trap="En $-\infty$, la forme du cours est $x^n \mathrm{e}^x \to 0$. Au Bac, toujours faire apparaître EXACTEMENT $\frac{\mathrm{e}^x}{x^n}$ ou $x^n \mathrm{e}^x$ avant de citer la croissance comparée !"}
$$\lim_{x \to +\infty} \mathrm{e}^x = +\infty \qquad ; \qquad \lim_{x \to -\infty} \mathrm{e}^x = 0$$
Pour tout entier $n \ge 1$ :
$$\lim_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^n} = +\infty \qquad ; \qquad \lim_{x \to +\infty} \dfrac{x^n}{\mathrm{e}^x} = \lim_{x \to +\infty} x^n\mathrm{e}^{-x} = 0 \qquad ; \qquad \lim_{x \to -\infty} x^n \mathrm{e}^x = 0$$
:::

:::formule[Limites usuelles et taux d'accroissement]{usage="Calculer les limites de référence des puissances et lever une forme indéterminée $0/0$ en $a$ par dérivation" units="Sans unité" trap="Ne pas confondre $\lim_{0^+}\frac{1}{x} = +\infty$ et $\lim_{0^-}\frac{1}{x} = -\infty$"}
$$\lim_{x\to\pm\infty}\dfrac{1}{x^n} = 0 \quad (n \ge 1) \qquad ; \qquad \lim_{x\to 0}\dfrac{\mathrm{e}^x - 1}{x} = 1 \qquad ; \qquad \lim_{x \to a}\dfrac{g(x)-g(a)}{x-a} = g'(a)$$
:::

## 3. Opérations sur les limites et levée des 4 formes indéterminées

Les **4 formes indéterminées (FI)** sont : **$\infty - \infty$**, **$0 \times \infty$**, **$\dfrac{\infty}{\infty}$**, **$\dfrac{0}{0}$**.
*(En revanche, $\dfrac{\infty}{0^+} = \infty$ et $\dfrac{0}{\infty} = 0$ ne sont PAS indéterminées !)*

| Type d'expression | Forme indéterminée | Réflexe de levée | Exemple rédigé |
|---|---|---|---|
| **Polynôme** en $\pm\infty$ | $\infty - \infty$ | Factoriser par le **monôme de plus haut degré** | $2x^3 - 5x^2 = x^3(2 - \frac{5}{x}) \to +\infty$ |
| **Fraction rationnelle** en $\pm\infty$ | $\frac{\infty}{\infty}$ | Factoriser numérateur et dénominateur par leur **plus haut degré** | $\dfrac{3x^2+1}{2x^2-x} = \dfrac{3+\frac{1}{x^2}}{2-\frac{1}{x}} \to \dfrac{3}{2}$ |
| **Mélange $x$ et $\mathrm{e}^x$** en $+\infty$ | $\infty - \infty$ ou $\frac{\infty}{\infty}$ | Factoriser par **$\mathrm{e}^x$** ou **$x$** + croissance comparée | $\mathrm{e}^x - 5x = x\left(\dfrac{\mathrm{e}^x}{x} - 5\right) \to +\infty$ |
| **Racines carrées** | $\infty - \infty$ | Multiplier haut et bas par l'**expression conjuguée** | $\sqrt{x^2+6x}-x = \dfrac{6x}{\sqrt{x^2+6x}+x} \to 3$ |
| **Quotient en $a$** | $\frac{0}{0}$ | Factoriser par **$(x-a)$** ou **taux d'accroissement** | $\dfrac{x^2-4}{x-2} = x+2 \to 4$ |

:::methode[Rédiger une limite par composition (ex. $\lim_{x\to+\infty}\mathrm{e}^{-2x+5}$)]
Toujours rédiger en **3 lignes claires** :
1. $\lim_{x \to +\infty} (-2x + 5) = -\infty$ (on pose $X = -2x + 5$).
2. Or $\lim_{X \to -\infty} \mathrm{e}^X = 0$.
3. Donc, **par composition**, $\lim_{x \to +\infty} \mathrm{e}^{-2x+5} = 0$.
:::

## 4. Théorèmes de comparaison et d'encadrement

:::theoreme[Théorèmes de comparaison (limites infinies)]
Si, pour tout $x$ assez grand (au voisinage de $+\infty$) :
- $f(x) \ge g(x)$ et $\lim_{x \to +\infty} g(x) = +\infty$, alors $\lim_{x \to +\infty} f(x) = +\infty$.
- $f(x) \le g(x)$ et $\lim_{x \to +\infty} g(x) = -\infty$, alors $\lim_{x \to +\infty} f(x) = -\infty$.
:::

:::formule[Théorème des gendarmes (encadrement)]{usage="Trouver la limite finie d'une fonction oscillante contenant $\sin(x)$ ou $\cos(x)$" units="Sans unité" trap="Les deux fonctions encadrantes $g$ et $h$ doivent converger vers la MÊME limite finie $\ell$ ! Si elles ont deux limites différentes, on ne peut rien conclure"}
Si au voisinage de $a$ (ou $\pm\infty$), $g(x) \le f(x) \le h(x)$ et $\lim g(x) = \lim h(x) = \ell \in \mathbb{R}$, alors :
$$\lim f(x) = \ell$$
*Exemple :* Pour $x > 0$, $-1 \le \cos(x) \le 1 \implies 3 - \dfrac{1}{x} \le \dfrac{3x+\cos(x)}{x} \le 3 + \dfrac{1}{x}$. Comme les deux bornes tendent vers $3$ en $+\infty$, $\lim_{x\to+\infty} \dfrac{3x+\cos(x)}{x} = 3$.
:::

## À connaître PAR CŒUR vs Donné au contrôle / au Bac

:::theoreme[À connaître PAR CŒUR (exigible sans document)]
- **Limites de référence** : fonctions puissances ($x^n$, $\frac{1}{x^n}$ en $\pm\infty$ et en $0^\pm$), racine carrée, et fonction exponentielle ($\lim_{+\infty} \mathrm{e}^x = +\infty$, $\lim_{-\infty} \mathrm{e}^x = 0$, $\lim_{x \to 0} \frac{\mathrm{e}^x - 1}{x} = 1$).
- **Croissances comparées avec l'exponentielle** (pour tout entier $n \ge 1$) : $\lim_{x \to +\infty} \frac{\mathrm{e}^x}{x^n} = +\infty$, $\lim_{x \to +\infty} x^n \mathrm{e}^{-x} = 0$, $\lim_{x \to -\infty} x^n \mathrm{e}^x = 0$ (et démonstration exigible de $\lim_{+\infty} \frac{\mathrm{e}^x}{x} = +\infty$).
- **Opérations sur les limites et 4 formes indéterminées** ($\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$) ainsi que les réflexes de levée (factorisation par le terme dominant, quantité conjuguée, taux d'accroissement $\lim_{x \to a} \frac{g(x)-g(a)}{x-a} = g'(a)$).
- **Composition de limites** (rédaction en 3 étapes) et **limites à droite / à gauche** ($a^+$ et $a^-$ à l'aide du tableau de signes du dénominateur).
- **Asymptotes et position relative** : asymptote horizontale $y = \ell$ (limite finie en $\pm\infty$), asymptote verticale $x = a$ (limite infinie en $a^\pm$), et étude du signe de $f(x) - \ell$.
- **Théorèmes de comparaison et des gendarmes** (comparaison pour une limite infinie, encadrement pour une limite finie).
:::

:::prerequis[Donné dans l'énoncé au contrôle / au Bac (à savoir exploiter)]
- **Écritures factorisées intermédiaires** : les sujets guident fréquemment par une question « Montrer que pour tout $x > 0$, $f(x) = \dots$, puis en déduire la limite en $+\infty$ » pour faire apparaître une croissance comparée.
- **Encadrements ou fonctions auxiliaires** : dans les exercices avancés utilisant comparaison ou gendarmes, la fonction majorante/minorante est généralement introduite dans une question préalable.
- **Courbe représentative ou tableau de variations partiel** pouvant être donné pour conjecturer les asymptotes ou vérifier la cohérence des limites obtenues.
- **Calculatrice en mode examen** (graphique / table de valeurs) pour contrôler numériquement une limite en $\pm\infty$ ou en $a^\pm$ avant de rédiger la démonstration.
:::
