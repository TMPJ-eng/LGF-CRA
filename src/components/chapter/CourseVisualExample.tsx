'use client';

import { Compass } from 'lucide-react';
import React from 'react';

import { MathText } from '@/components/ui/MathText';

interface VisualExampleSpec {
  title: string;
  caption: string;
  svg: React.ReactNode;
  steps: Array<{ label: string; text: string }>;
}

const VISUAL_EXAMPLES: Record<string, VisualExampleSpec> = {
  suites: {
    title: 'Exemple graphique : suite récurrente $u_{n+1} = \\frac{1}{2}u_n + 3$ (escalier & point fixe)',
    caption:
      'On trace $y = f(x) = 0{,}5x + 3$ et la droite $y = x$. Les termes $u_0, u_1, u_2, \\dots$ convergent en escalier vers l’intersection $\\ell = 6$.',
    svg: (
      <svg viewBox="0 0 320 200" className="w-full max-w-md text-ink" role="img" aria-label="Escalier de convergence vers le point fixe l=6">
        <line x1="30" y1="175" x2="300" y2="175" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="30" y1="175" x2="30" y2="15" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        {/* y = x */}
        <line x1="30" y1="175" x2="260" y2="20" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1.2" />
        <text x="242" y="20" fontSize="10" fill="currentColor" opacity="0.65">y = x</text>
        {/* y = 0.5x + 3 */}
        <line x1="30" y1="115" x2="275" y2="32" stroke="var(--accent-math)" strokeWidth="2" />
        <text x="230" y="58" fontSize="10" fill="var(--accent-math)">y = f(x)</text>
        {/* Staircase from u0=1 to l=6 */}
        <polyline
          points="65,175 65,103 137,103 137,79 173,79 173,67 191,67"
          fill="none"
          stroke="#0D9488"
          strokeWidth="1.6"
        />
        <circle cx="209" cy="54" r="3.5" fill="var(--accent-math)" />
        <text x="60" y="190" fontSize="10" fill="currentColor">u₀</text>
        <text x="132" y="190" fontSize="10" fill="currentColor">u₁</text>
        <text x="168" y="190" fontSize="10" fill="currentColor">u₂</text>
        <line x1="209" y1="54" x2="209" y2="175" stroke="var(--accent-math)" strokeDasharray="2 3" strokeOpacity="0.5" />
        <text x="200" y="190" fontSize="10" fontWeight="bold" fill="var(--accent-math)">ℓ = 6</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Lecture graphique',
        text: 'La suite croît ($u_0 < u_1 < u_2 < \\dots$) et reste majorée par l’abscisse du point d’intersection $\\ell = 6$.',
      },
      {
        label: '2. Formule appliquée',
        text: 'Par le théorème de convergence monotone, $(u_n)$ converge vers $\\ell$ vérifiant $f(\\ell) = \\ell \\iff \\ell = \\frac{1}{2}\\ell + 3 \\iff \\ell = 6$.',
      },
    ],
  },
  'geometrie-espace': {
    title: 'Exemple graphique : projeté orthogonal $H$ d’un point $M$ sur un plan $\\mathcal{P}$',
    caption:
      'Le vecteur $\\overrightarrow{MH}$ est colinéaire au vecteur normal $\\vec{n}(a;b;c)$ du plan $\\mathcal{P}$, ce qui permet de paramétrer la droite $(MH)$.',
    svg: (
      <svg viewBox="0 0 320 190" className="w-full max-w-md text-ink" role="img" aria-label="Projeté orthogonal H de M sur le plan P">
        <polygon points="35,140 220,165 290,105 105,85" fill="var(--accent-math)" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
        <text x="245" y="112" fontSize="11" fill="currentColor" opacity="0.75">Plan P</text>
        <line x1="160" y1="30" x2="160" y2="126" stroke="var(--accent-math)" strokeWidth="1.8" strokeDasharray="4 3" />
        <polyline points="160,114 172,115 172,127" fill="none" stroke="currentColor" strokeWidth="1.2" />
        {/* Normal vector n */}
        <line x1="215" y1="125" x2="215" y2="70" stroke="#0D9488" strokeWidth="2" />
        <polygon points="215,65 211,73 219,73" fill="#0D9488" />
        <text x="223" y="82" fontSize="11" fill="#0D9488" fontWeight="bold">n(a;b;c)</text>
        <circle cx="160" cy="30" r="3.5" fill="var(--accent-math)" />
        <text x="168" y="33" fontSize="11" fontWeight="bold" fill="currentColor">M(x_M;y_M;z_M)</text>
        <circle cx="160" cy="126" r="3.5" fill="var(--accent-math)" />
        <text x="135" y="142" fontSize="11" fontWeight="bold" fill="var(--accent-math)">H</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Paramétrer $(MH)$',
        text: 'On écrit $x = x_M + at$, $y = y_M + bt$, $z = z_M + ct$ avec $\\vec{n}(a;b;c)$ normal à $\\mathcal{P}$.',
      },
      {
        label: '2. Injecter dans $\\mathcal{P}$',
        text: 'On remplace $x, y, z$ dans $ax+by+cz+d=0$ pour trouver $t_H$, puis on obtient $H$ et la distance $MH = \\frac{|ax_M+by_M+cz_M+d|}{\\sqrt{a^2+b^2+c^2}}$.',
      },
    ],
  },
  denombrement: {
    title: 'Exemple visuel : relation de Pascal $\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$',
    caption:
      'Chaque coefficient du triangle de Pascal est la somme des deux coefficients situés juste au-dessus de lui.',
    svg: (
      <svg viewBox="0 0 320 175" className="w-full max-w-md text-ink" role="img" aria-label="Triangle de Pascal et relation de Pascal">
        <text x="156" y="25" fontSize="12" fill="currentColor">1</text>
        <text x="136" y="50" fontSize="12" fill="currentColor">1</text>
        <text x="176" y="50" fontSize="12" fill="currentColor">1</text>
        <text x="116" y="75" fontSize="12" fill="currentColor">1</text>
        <text x="156" y="75" fontSize="12" fill="currentColor">2</text>
        <text x="196" y="75" fontSize="12" fill="currentColor">1</text>
        <text x="96" y="100" fontSize="12" fill="currentColor">1</text>
        <rect x="128" y="86" width="24" height="20" rx="4" fill="var(--accent-math)" fillOpacity="0.14" stroke="var(--accent-math)" />
        <text x="136" y="100" fontSize="12" fontWeight="bold" fill="var(--accent-math)">3</text>
        <rect x="168" y="86" width="24" height="20" rx="4" fill="var(--accent-math)" fillOpacity="0.14" stroke="var(--accent-math)" />
        <text x="176" y="100" fontSize="12" fontWeight="bold" fill="var(--accent-math)">3</text>
        <text x="216" y="100" fontSize="12" fill="currentColor">1</text>
        <line x1="140" y1="106" x2="156" y2="122" stroke="#0D9488" strokeWidth="1.5" />
        <line x1="180" y1="106" x2="164" y2="122" stroke="#0D9488" strokeWidth="1.5" />
        <text x="76" y="136" fontSize="12" fill="currentColor">1</text>
        <text x="116" y="136" fontSize="12" fill="currentColor">4</text>
        <rect x="148" y="122" width="24" height="20" rx="4" fill="#0D9488" fillOpacity="0.16" stroke="#0D9488" />
        <text x="156" y="136" fontSize="12" fontWeight="bold" fill="#0D9488">6</text>
        <text x="196" y="136" fontSize="12" fill="currentColor">4</text>
        <text x="236" y="136" fontSize="12" fill="currentColor">1</text>
        <text x="55" y="162" fontSize="10" fill="currentColor" opacity="0.7">Ligne n=4 : somme = 1+4+6+4+1 = 16 = 2⁴</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Lecture sur le triangle',
        text: 'À la ligne $n=4$, $\\binom{4}{2} = \\binom{3}{1} + \\binom{3}{2} = 3 + 3 = 6$.',
      },
      {
        label: '2. Somme d’une ligne',
        text: 'La somme des coefficients de la ligne $n$ vaut toujours $\\sum_{k=0}^n \\binom{n}{k} = 2^n$ (nombre total de parties).',
      },
    ],
  },
  'limites-fonctions': {
    title: 'Exemple graphique : asymptote horizontale $y = 0$ et verticale $x = a$',
    caption:
      'Illustration d’une fonction présentant une asymptote verticale en $x = 1$ ($\\lim_{1^+} = +\\infty$) et une asymptote horizontale $y = 2$ en $+\\infty$.',
    svg: (
      <svg viewBox="0 0 320 185" className="w-full max-w-md text-ink" role="img" aria-label="Asymptotes verticale et horizontale">
        <line x1="30" y1="155" x2="300" y2="155" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="45" y1="170" x2="45" y2="15" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        {/* Vertical asymptote x = 1 */}
        <line x1="100" y1="15" x2="100" y2="170" stroke="#E11D48" strokeDasharray="4 4" strokeWidth="1.4" />
        <text x="104" y="25" fontSize="10" fill="#E11D48">x = 1 (AV)</text>
        {/* Horizontal asymptote y = 2 */}
        <line x1="30" y1="105" x2="295" y2="105" stroke="#0D9488" strokeDasharray="4 4" strokeWidth="1.4" />
        <text x="230" y="98" fontSize="10" fill="#0D9488">y = 2 (AH)</text>
        {/* Curve */}
        <path d="M 106,20 Q 116,95 290,103" fill="none" stroke="var(--accent-math)" strokeWidth="2.2" />
        <text x="195" y="75" fontSize="11" fontWeight="bold" fill="var(--accent-math)">C_f</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Asymptote verticale',
        text: 'Quand $x \\to 1^+$, $f(x) \\to +\\infty$ : la courbe longe la droite verticale $x = 1$.',
      },
      {
        label: '2. Asymptote horizontale',
        text: 'Quand $x \\to +\\infty$, $f(x) \\to 2$ : la droite $y = 2$ est asymptote horizontale en $+\\infty$.',
      },
    ],
  },
  'schema-bernoulli': {
    title: 'Exemple graphique : loi binomiale $\\mathcal{B}(4 ; 0{,}5)$ et arbre des chemins',
    caption:
      'Distribution des probabilités $P(X=k) = \\binom{4}{k}(0{,}5)^4$ : symétrique autour de l’espérance $E(X) = np = 2$.',
    svg: (
      <svg viewBox="0 0 320 175" className="w-full max-w-md text-ink" role="img" aria-label="Diagramme en bâtons de la loi binomiale B(4, 0.5)">
        <line x1="35" y1="145" x2="290" y2="145" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        {[
          { k: 0, h: 18, lbl: '1/16' },
          { k: 1, h: 72, lbl: '4/16' },
          { k: 2, h: 108, lbl: '6/16' },
          { k: 3, h: 72, lbl: '4/16' },
          { k: 4, h: 18, lbl: '1/16' },
        ].map((b, i) => {
          const x = 62 + i * 48;
          return (
            <g key={b.k}>
              <rect
                x={x - 12}
                y={145 - b.h}
                width="24"
                height={b.h}
                rx="3"
                fill={b.k === 2 ? 'var(--accent-math)' : '#0D9488'}
                fillOpacity={b.k === 2 ? '0.85' : '0.45'}
              />
              <text x={x - 10} y={139 - b.h} fontSize="9" fill="currentColor">{b.lbl}</text>
              <text x={x - 4} y="160" fontSize="10" fill="currentColor">k={b.k}</text>
            </g>
          );
        })}
        <text x="135" y="18" fontSize="10" fontWeight="bold" fill="var(--accent-math)">E(X) = np = 2</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Formule exacte',
        text: 'Pour $k = 2$, il y a $\\binom{4}{2} = 6$ chemins favorables sur $16$, donc $P(X=2) = \\frac{6}{16} = 0{,}375$.',
      },
      {
        label: '2. Passage au complémentaire',
        text: '$P(X \\ge 1) = 1 - P(X=0) = 1 - \\frac{1}{16} = \\frac{15}{16} = 0{,}9375$.',
      },
    ],
  },
  'acides-bases': {
    title: 'Exemple graphique : diagramme de prédominance et calcul de pH',
    caption:
      'Pour un couple $\\mathrm{AH}/\\mathrm{A^-}$ de $\\mathrm{pK_A} = 4{,}8$ (acide éthanoïque), le $\\mathrm{pH}$ fixe l’espèce majoritaire.',
    svg: (
      <svg viewBox="0 0 320 140" className="w-full max-w-md text-ink" role="img" aria-label="Diagramme de prédominance acide-base">
        <line x1="25" y1="75" x2="295" y2="75" stroke="currentColor" strokeWidth="1.8" />
        <polygon points="298,75 290,71 290,79" fill="currentColor" />
        <text x="282" y="92" fontSize="10" fill="currentColor">pH</text>
        <line x1="150" y1="45" x2="150" y2="95" stroke="var(--accent-pc)" strokeWidth="2" />
        <text x="130" y="112" fontSize="10" fontWeight="bold" fill="var(--accent-pc)">pK_A = 4,8</text>
        <rect x="35" y="38" width="105" height="26" rx="6" fill="#E11D48" fillOpacity="0.12" />
        <text x="48" y="55" fontSize="10" fontWeight="bold" fill="#E11D48">AH prédomine</text>
        <rect x="160" y="38" width="120" height="26" rx="6" fill="var(--accent-pc)" fillOpacity="0.14" />
        <text x="172" y="55" fontSize="10" fontWeight="bold" fill="var(--accent-pc)">A⁻ prédomine</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Formule du pH',
        text: 'Si $[\\mathrm{H_3O^+}] = 1{,}0 \\times 10^{-3}\\ \\mathrm{mol\\cdot L^{-1}}$, alors $\\mathrm{pH} = -\\log(10^{-3}) = 3{,}0$.',
      },
      {
        label: '2. Lecture du diagramme',
        text: 'Comme $\\mathrm{pH} = 3{,}0 < \\mathrm{pK_A} = 4{,}8$, l’espèce acide $\\mathrm{CH_3COOH}$ prédomine.',
      },
    ],
  },
  'methodes-physiques-analyse': {
    title: 'Exemple graphique : droite d’étalonnage (Loi de Beer-Lambert $A = k \\cdot c$)',
    caption:
      'On trace $A = f(c)$ avec des étalons, puis on lit la concentration inconnue $c_{\\text{inc}}$ par projection.',
    svg: (
      <svg viewBox="0 0 320 175" className="w-full max-w-md text-ink" role="img" aria-label="Droite d'étalonnage Beer-Lambert">
        <line x1="35" y1="150" x2="290" y2="150" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="35" y1="150" x2="35" y2="20" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <text x="255" y="165" fontSize="10" fill="currentColor">c (mmol/L)</text>
        <text x="12" y="25" fontSize="10" fill="currentColor">A</text>
        <line x1="35" y1="150" x2="265" y2="30" stroke="var(--accent-pc)" strokeWidth="2" />
        {[1, 2, 3, 4].map((i) => (
          <circle key={i} cx={35 + i * 50} cy={150 - i * 26} r="3" fill="var(--accent-pc)" />
        ))}
        {/* Unknown measurement */}
        <line x1="35" y1="85" x2="160" y2="85" stroke="#D97706" strokeDasharray="4 3" strokeWidth="1.5" />
        <line x1="160" y1="85" x2="160" y2="150" stroke="#D97706" strokeDasharray="4 3" strokeWidth="1.5" />
        <circle cx="160" cy="85" r="3.5" fill="#D97706" />
        <text x="8" y="88" fontSize="9" fontWeight="bold" fill="#D97706">A_inc</text>
        <text x="150" y="165" fontSize="9" fontWeight="bold" fill="#D97706">c_inc</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Modélisation linéaire',
        text: 'Les points étalons sont alignés avec l’origine ($A = k\\cdot c$), ce qui valide la loi de Beer-Lambert.',
      },
      {
        label: '2. Exploitation',
        text: 'Pour $A_{\\text{inc}} = 0{,}65$ et $k = 0{,}26\\ \\mathrm{L\\cdot mmol^{-1}}$, on lit $c_{\\text{inc}} = \\frac{0{,}65}{0{,}26} = 2{,}5\\ \\mathrm{mmol\\cdot L^{-1}}$.',
      },
    ],
  },
  'methodes-chimiques-analyse': {
    title: 'Exemple graphique : repérage de $V_E$ en pH-métrie et en conductimétrie',
    caption:
      'À gauche : saut de pH (méthode des tangentes ou pic dérivé). À droite : rupture de pente $\\sigma(V)$ en conductimétrie.',
    svg: (
      <svg viewBox="0 0 320 165" className="w-full max-w-md text-ink" role="img" aria-label="Courbes de titrage pH-métrique et conductimétrique">
        {/* Left: pH curve */}
        <line x1="20" y1="140" x2="145" y2="140" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="20" y1="140" x2="20" y2="20" stroke="currentColor" strokeOpacity="0.35" />
        <path d="M 22,122 C 65,118 75,115 80,80 C 85,45 95,40 140,36" fill="none" stroke="var(--accent-math)" strokeWidth="2" />
        <line x1="80" y1="80" x2="80" y2="140" stroke="#E11D48" strokeDasharray="3 3" />
        <circle cx="80" cy="80" r="3" fill="#E11D48" />
        <text x="72" y="153" fontSize="9" fill="#E11D48">V_E</text>
        <text x="35" y="20" fontSize="10" fontWeight="bold" fill="currentColor">pH = f(V)</text>
        {/* Right: sigma curve */}
        <line x1="175" y1="140" x2="300" y2="140" stroke="currentColor" strokeOpacity="0.35" />
        <line x1="175" y1="140" x2="175" y2="20" stroke="currentColor" strokeOpacity="0.35" />
        <polyline points="178,52 235,105 295,40" fill="none" stroke="var(--accent-pc)" strokeWidth="2" />
        <line x1="235" y1="105" x2="235" y2="140" stroke="#E11D48" strokeDasharray="3 3" />
        <circle cx="235" cy="105" r="3" fill="#E11D48" />
        <text x="228" y="153" fontSize="9" fill="#E11D48">V_E</text>
        <text x="190" y="20" fontSize="10" fontWeight="bold" fill="currentColor">σ = f(V)</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Lire $V_E$',
        text: 'En pH-métrie au point d’inflexion (ou pic de $\\frac{\\mathrm{d}\\,\\mathrm{pH}}{\\mathrm{d}V}$) ; en conductimétrie à l’intersection des deux droites.',
      },
      {
        label: '2. Appliquer la stœchiométrie',
        text: 'À l’équivalence pour $aA + bB \\to \\text{prod.}$, $\\frac{c_A V_A}{a} = \\frac{c_B V_E}{b}$.',
      },
    ],
  },
  newton: {
    title: 'Exemple graphique : repère de Frenet $(\\vec{u}_T, \\vec{u}_N)$ pour un satellite',
    caption:
      'La force gravitationnelle $\\vec{F}$ et l’accélération $\\vec{a}$ sont centripètes (suivant $\\vec{u}_N$), perpendiculaires à la vitesse $\\vec{v}$.',
    svg: (
      <svg viewBox="0 0 320 180" className="w-full max-w-md text-ink" role="img" aria-label="Satellite en orbite circulaire dans le repère de Frenet">
        <circle cx="160" cy="95" r="68" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="4 4" strokeWidth="1.4" />
        <circle cx="160" cy="95" r="18" fill="var(--accent-pc)" fillOpacity="0.25" stroke="var(--accent-pc)" strokeWidth="1.5" />
        <text x="148" y="99" fontSize="10" fontWeight="bold" fill="currentColor">Terre</text>
        {/* Satellite at top-right */}
        <circle cx="208" cy="47" r="4.5" fill="var(--accent-math)" />
        {/* u_T / v */}
        <line x1="208" y1="47" x2="255" y2="94" stroke="#0D9488" strokeWidth="2" />
        <text x="255" y="90" fontSize="10" fontWeight="bold" fill="#0D9488">v (u_T)</text>
        {/* u_N / a / F */}
        <line x1="208" y1="47" x2="174" y2="81" stroke="#E11D48" strokeWidth="2" />
        <text x="188" y="78" fontSize="10" fontWeight="bold" fill="#E11D48">F, a (u_N)</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Projection sur $\\vec{u}_T$ et $\\vec{u}_N$',
        text: '$a_T = \\frac{\\mathrm{d}v}{\\mathrm{d}t} = 0$ (vitesse constante) et $a_N = \\frac{v^2}{r} = G\\frac{M_T}{r^2}$.',
      },
      {
        label: '2. Vitesse et 3e loi de Kepler',
        text: 'On en déduit $v = \\sqrt{\\frac{GM_T}{r}}$, puis $T = \\frac{2\\pi r}{v} \\implies \\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM_T}$.',
      },
    ],
  },
  'champ-uniforme': {
    title: 'Exemple graphique : trajectoire parabolique, sommet $S$ et portée $x_P$',
    caption:
      'Au sommet $S$, $v_z = 0$ mais le vecteur vitesse $\\vec{v}_S = v_0\\cos\\alpha\\,\\vec{i}$ est horizontal et non nul.',
    svg: (
      <svg viewBox="0 0 320 175" className="w-full max-w-md text-ink" role="img" aria-label="Trajectoire parabolique d'un projectile">
        <line x1="25" y1="145" x2="295" y2="145" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="35" y1="155" x2="35" y2="20" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M 35,145 Q 155,15 275,145" fill="none" stroke="var(--accent-math)" strokeWidth="2.2" />
        {/* v0 vector */}
        <line x1="35" y1="145" x2="80" y2="85" stroke="#0D9488" strokeWidth="2" />
        <text x="58" y="92" fontSize="10" fontWeight="bold" fill="#0D9488">v₀ (α)</text>
        {/* Summit S */}
        <circle cx="155" cy="80" r="3.5" fill="#E11D48" />
        <line x1="155" y1="80" x2="200" y2="80" stroke="#E11D48" strokeWidth="1.8" />
        <text x="148" y="68" fontSize="10" fontWeight="bold" fill="#E11D48">S (v_z=0)</text>
        {/* Range xP */}
        <circle cx="275" cy="145" r="3.5" fill="var(--accent-math)" />
        <text x="262" y="160" fontSize="10" fontWeight="bold" fill="var(--accent-math)">x_P</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Flèche (sommet $S$)',
        text: 'On résout $v_z(t_S) = -gt_S + v_0\\sin\\alpha = 0 \\implies t_S = \\frac{v_0\\sin\\alpha}{g}$, puis $z_S = z(t_S)$.',
      },
      {
        label: '2. Portée $x_P$',
        text: 'On résout $z(t_P) = 0$ (pour $t_P > 0$) et on calcule $x_P = (v_0\\cos\\alpha)t_P$.',
      },
    ],
  },
  'sons-doppler': {
    title: 'Exemple graphique : compression des fronts d’onde (effet Doppler)',
    caption:
      'La source se déplace vers la droite à vitesse $v_S$ : devant elle, les crêtes se resserrent ($\\lambda_R < \\lambda_E \\implies f_R > f_E$).',
    svg: (
      <svg viewBox="0 0 320 170" className="w-full max-w-md text-ink" role="img" aria-label="Fronts d'onde comprimés par effet Doppler">
        <circle cx="155" cy="85" r="65" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.3" />
        <circle cx="170" cy="85" r="46" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.3" />
        <circle cx="185" cy="85" r="28" fill="none" stroke="var(--accent-pc)" strokeWidth="1.5" />
        <circle cx="200" cy="85" r="12" fill="var(--accent-pc)" fillOpacity="0.25" stroke="var(--accent-pc)" strokeWidth="1.5" />
        <circle cx="205" cy="85" r="3.5" fill="#E11D48" />
        <line x1="205" y1="85" x2="238" y2="85" stroke="#E11D48" strokeWidth="1.8" />
        <text x="215" y="77" fontSize="10" fontWeight="bold" fill="#E11D48">v_S</text>
        <text x="20" y="160" fontSize="10" fill="currentColor" opacity="0.75">Éloignement : λ_R &gt; λ_E (grave)</text>
        <text x="195" y="160" fontSize="10" fill="var(--accent-pc)" fontWeight="bold">Approche : f_R &gt; f_E</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Signe au dénominateur',
        text: 'En rapprochement : $f_R = \\frac{f_E}{1 - v_S/c} > f_E$ (son plus aigu). En éloignement : $f_R = \\frac{f_E}{1 + v_S/c} < f_E$.',
      },
      {
        label: '2. Niveau sonore',
        text: 'Doubler l’intensité $I$ ajoute $+3\\ \\mathrm{dB}$ ($L = 10\\log(I/I_0)$) ; doubler la distance $d$ retire $-6\\ \\mathrm{dB}$.',
      },
    ],
  },
  'diffraction-interferences': {
    title: 'Exemple graphique : figure de diffraction ($L = \\frac{2\\lambda D}{a}$) et fentes d’Young ($i = \\frac{\\lambda D}{b}$)',
    caption:
      'En diffraction, la tache centrale est 2 fois plus large que les taches latérales. En interférences, les franges sont équidistantes d’interfrange $i$.',
    svg: (
      <svg viewBox="0 0 320 170" className="w-full max-w-md text-ink" role="img" aria-label="Diffraction et interférences sur un écran">
        {/* Diffraction envelope */}
        <line x1="20" y1="75" x2="300" y2="75" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="115" y="45" width="90" height="22" rx="4" fill="var(--accent-math)" fillOpacity="0.75" />
        <rect x="65" y="50" width="42" height="17" rx="3" fill="var(--accent-math)" fillOpacity="0.35" />
        <rect x="213" y="50" width="42" height="17" rx="3" fill="var(--accent-math)" fillOpacity="0.35" />
        <line x1="115" y1="36" x2="205" y2="36" stroke="#E11D48" strokeWidth="1.5" />
        <text x="135" y="29" fontSize="10" fontWeight="bold" fill="#E11D48">L = 2λD/a</text>
        {/* Young fringes */}
        <line x1="20" y1="142" x2="300" y2="142" stroke="currentColor" strokeOpacity="0.35" />
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <rect
            key={k}
            x={75 + k * 28}
            y="115"
            width="12"
            height="20"
            rx="2"
            fill="var(--accent-pc)"
            fillOpacity={k === 3 ? '0.9' : '0.55'}
          />
        ))}
        <line x1="137" y1="106" x2="165" y2="106" stroke="var(--accent-pc)" strokeWidth="1.5" />
        <text x="138" y="100" fontSize="10" fontWeight="bold" fill="var(--accent-pc)">i = λD/b</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Diffraction par une fente $a$',
        text: 'On mesure $L$, puis on utilise $\\theta = \\frac{\\lambda}{a} = \\frac{L}{2D} \\implies a = \\frac{2\\lambda D}{L}$ (tout en mètres !).',
      },
      {
        label: '2. Interfrange sur $N$ franges',
        text: 'Entre $N$ franges brillantes consécutives, il y a $N-1$ interfranges : $i = \\frac{d}{N-1}$, puis $b = \\frac{\\lambda D}{i}$.',
      },
    ],
  },
};

export function CourseVisualExample({ chapterSlug }: { chapterSlug: string }) {
  const spec = VISUAL_EXAMPLES[chapterSlug];
  if (!spec) return null;

  return (
    <section className="mt-8 rounded-2xl border border-border bg-subtle/40 p-5 sm:p-6">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        <Compass className="h-4 w-4 text-accent-math" />
        <span>Exercice exemple & visualisation graphique</span>
      </div>

      <h3 className="text-base font-semibold text-ink">
        <MathText text={spec.title} />
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
        <MathText text={spec.caption} />
      </p>

      <div className="mt-4 grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex justify-center rounded-xl border border-border-subtle bg-surface p-4">
          {spec.svg}
        </div>

        <ol className="space-y-3">
          {spec.steps.map((st, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-border-subtle bg-surface p-3.5 text-xs leading-relaxed text-ink-secondary"
            >
              <p className="font-semibold text-ink">
                <MathText text={st.label} />
              </p>
              <div className="mt-1">
                <MathText text={st.text} as="div" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
