---
title: "Limites de fonctions et asymptotes"
subject: mathematiques
chapterSlug: limites-fonctions
chapterNumber: 4
subtitle: "Limites en l'infini et en un réel, asymptotes horizontales et verticales, formes indéterminées, croissances comparées et théorèmes de comparaison"
estimatedMinutes: 45
sourceScope: lgf
prerequisites:
  - "Fonction exponentielle et fonctions de référence (Première)"
  - "Limites de suites et théorème des gendarmes (Terminale Ch.1)"
keyNotions:
  - "Asymptote horizontale et verticale"
  - "Opérations sur les limites"
  - "Formes indéterminées"
  - "Limites composées"
  - "Croissances comparées avec exp"
  - "Théorèmes de comparaison et d'encadrement"
sourceDocs:
  - "LGF/document/Mathématique/Cours_Maths_Terminale_Pronote/Chapitre 4 - Limites de Fonctions/T.C4 - 0.1 Leçon.pdf"
---

## Limites en $\pm\infty$, en un réel $a$ et asymptotes

:::prerequis[Vu en Première]
La fonction exponentielle $x \mapsto \mathrm{e}^x$ est strictement positive et strictement croissante sur $\mathbb{R}$, avec $\mathrm{e}^0 = 1$ et $\mathrm{e}^{-x} = \dfrac{1}{\mathrm{e}^x}$.
:::

:::definition[Asymptote horizontale et asymptote verticale]
- Si $\lim_{x \to +\infty} f(x) = \ell$ (ou en $-\infty$), la droite d'équation **$y = \ell$** est **asymptote horizontale** à la courbe $\mathcal{C}_f$ au voisinage de $+\infty$ (ou $-\infty$).
- Si $\lim_{x \to a^+} f(x) = \pm\infty$ ou $\lim_{x \to a^-} f(x) = \pm\infty$, la droite d'équation **$x = a$** est **asymptote verticale** à $\mathcal{C}_f$.
:::

:::attention[Limite à droite et limite à gauche en $a$]
Lorsque le dénominateur d'un quotient s'annule en $a$, il faut impérativement déterminer le **signe du dénominateur** (noté $0^+$ ou $0^-$) pour savoir si la limite vaut $+\infty$ ou $-\infty$ !
:::

## Limites de référence et croissances comparées

:::formule[Limites de la fonction exponentielle et croissances comparées]{usage="Lever les formes indéterminées mêlant $x^n$ et $\mathrm{e}^x$ en $+\infty$ et $-\infty$" units="Sans unité ($n \in \mathbb{N}^*$)" trap="En $-\infty$, c'est $x^n \mathrm{e}^x \to 0$ (pas $\frac{\mathrm{e}^x}{x^n}$ !). Ne jamais écrire « par croissance comparée » sans faire apparaître exactement la forme du cours"}
$$\lim_{x \to +\infty} \mathrm{e}^x = +\infty \qquad \text{et} \qquad \lim_{x \to -\infty} \mathrm{e}^x = 0$$
Pour tout entier $n \ge 1$ :
$$\lim_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^n} = +\infty \qquad \text{et} \qquad \lim_{x \to -\infty} x^n \mathrm{e}^x = 0$$
En particulier, $\lim_{x \to +\infty} \dfrac{x}{\mathrm{e}^x} = \lim_{x \to +\infty} x\mathrm{e}^{-x} = 0$.
:::

:::formule[Limites usuelles et taux d'accroissement]{usage="Calculer rapidement les limites de référence et lever une forme indéterminée $0/0$ en $0$" units="Sans unité" trap="Attention au signe en $0^+$ vs $0^-$ pour $\frac{1}{x}$ : $\lim_{0^+}\frac{1}{x} = +\infty$ mais $\lim_{0^-}\frac{1}{x} = -\infty$"}
$$\lim_{x\to\pm\infty}\dfrac{1}{x^n} = 0 \quad (n \ge 1) \qquad ; \qquad \lim_{x\to 0}\dfrac{\mathrm{e}^x - 1}{x} = 1$$
:::

## Formes indéterminées et méthodes de levée

Les 4 formes indéterminées (FI) sont : **$\infty - \infty$**, **$0 \times \infty$**, **$\dfrac{\infty}{\infty}$**, **$\dfrac{0}{0}$**.

:::methode[Lever une forme indéterminée en 4 réflexes]
1. **Polynôme ou fraction rationnelle en $\pm\infty$** : factoriser par le terme de plus haut degré ($x^n$).
2. **Présence de $\mathrm{e}^x$ et de $x$** : factoriser par $\mathrm{e}^x$ (ou par $x$) pour faire apparaître $\dfrac{\mathrm{e}^x}{x}$ ou $x\mathrm{e}^x$ (croissance comparée).
3. **Racines carrées ($\infty - \infty$)** : multiplier et diviser par l'**expression conjuguée**.
4. **Quotient $\dfrac{0}{0}$ en un réel $a$** : factoriser par $(x-a)$ ou reconnaître un **taux d'accroissement** $\lim_{x \to a} \dfrac{g(x)-g(a)}{x-a} = g'(a)$.
:::

## Composition de limites et théorèmes de comparaison

:::theoreme[Limite d'une fonction composée]
Si $\lim_{x \to a} u(x) = b$ et $\lim_{X \to b} v(X) = c$ (où $a, b, c$ sont réels ou $\pm\infty$), alors :
$$\lim_{x \to a} v(u(x)) = c$$
:::

:::formule[Théorème des gendarmes (encadrement)]{usage="Déterminer la limite d'une fonction oscillante (avec $\sin x$, $\cos x$) encadrée par deux fonctions de même limite" units="Sans unité" trap="Les deux fonctions encadrantes $g$ et $h$ doivent converger vers la MÊME limite finie $\ell$"}
Si, au voisinage de $a$ (ou $\pm\infty$), $g(x) \le f(x) \le h(x)$ et $\lim g(x) = \lim h(x) = \ell$, alors $\lim f(x) = \ell$.
:::
