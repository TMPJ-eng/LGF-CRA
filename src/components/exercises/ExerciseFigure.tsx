'use client';

import React from 'react';

import type { Exercise, SubjectId } from '@/types/content';

type FigureKind =
  | 'incline'
  | 'frenet-orbit'
  | 'pendulum'
  | 'elevator'
  | 'projectile'
  | 'capacitor'
  | 'titrage-ph'
  | 'titrage-cond'
  | 'beer-lambert'
  | 'ir-spectrum'
  | 'doppler-radar'
  | 'sound-barrier'
  | 'diffraction-young'
  | 'cube-space'
  | 'function-asymptotes'
  | 'maritime-map';

function detectFigureKind(exercise: Exercise, subject: SubjectId): FigureKind | null {
  const hay = `${exercise.id} ${exercise.title} ${exercise.notion} ${exercise.context}`.toLowerCase();

  if (subject === 'physique-chimie') {
    if (hay.includes('plan incliné') || hay.includes('skieur') || hay.includes('pente')) return 'incline';
    if (hay.includes('pendule')) return 'pendulum';
    if (hay.includes('ascenseur') || hay.includes('poids apparent')) return 'elevator';
    if (hay.includes('condensateur') || hay.includes('électron') || hay.includes('proton') || hay.includes('accélérateur') || hay.includes('champ électrique')) return 'capacitor';
    if (hay.includes('basket') || hay.includes('projectile') || hay.includes('parabol') || hay.includes('portée') || hay.includes('chute libre') || hay.includes('lancer')) return 'projectile';
    if (hay.includes('satellite') || hay.includes('galileo') || hay.includes('jupiter') || hay.includes('mars') || hay.includes('kepler') || hay.includes('virage') || hay.includes('frenet')) return 'frenet-orbit';
    if (hay.includes('conductim')) return 'titrage-cond';
    if (hay.includes('titrage') || hay.includes('vinaigre') || hay.includes('détartrant') || hay.includes('équivalence')) return 'titrage-ph';
    if (hay.includes('infrarouge') || hay.includes('spectre ir') || hay.includes('spectroscopie ir')) return 'ir-spectrum';
    if (hay.includes('beer-lambert') || hay.includes('absorbance') || hay.includes('spectrophotom') || hay.includes('sirop') || hay.includes('nitrite')) return 'beer-lambert';
    if (hay.includes('diffraction') || hay.includes('young') || hay.includes('interfrange') || hay.includes('cheveu') || hay.includes('suture')) return 'diffraction-young';
    if (hay.includes('radar') || hay.includes('échographie') || hay.includes('doppler') || hay.includes('buys ballot') || hay.includes('redshift')) return 'doppler-radar';
    if (hay.includes('concert') || hay.includes('mur antibruit') || hay.includes('décibel') || hay.includes('intensité sonore') || hay.includes('machines')) return 'sound-barrier';
  }

  if (subject === 'mathematiques') {
    if (hay.includes('cube') || hay.includes('tétraèdre') || hay.includes('repère orthonormé') || hay.includes('plan') || hay.includes('droite')) return 'cube-space';
    if (hay.includes('asymptote') || hay.includes('limites de fonctions') || hay.includes('rationnelle') || hay.includes('croissances comparées')) return 'function-asymptotes';
  }

  if (subject === 'geographie') {
    return 'maritime-map';
  }

  return null;
}

const FIGURE_SPECS: Record<FigureKind, { caption: string; svg: React.ReactNode }> = {
  incline: {
    caption: 'Schéma de situation — Repère lié au plan incliné (sans échelle)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Schéma technique plan incliné">
        <line x1="25" y1="130" x2="295" y2="130" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
        <line x1="25" y1="130" x2="265" y2="35" stroke="currentColor" strokeWidth="2.2" />
        <line x1="265" y1="130" x2="265" y2="35" stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
        <g transform="translate(150, 81) rotate(-21.6)">
          <rect x="-15" y="-14" width="30" height="14" rx="2" fill="#4F46E5" fillOpacity="0.18" stroke="#4F46E5" strokeWidth="1.4" />
          <line x1="0" y1="-7" x2="-62" y2="-7" stroke="#0D9488" strokeWidth="1.4" strokeDasharray="3 2" />
          <text x="-70" y="-10" fontSize="9.5" fontWeight="bold" fill="#0D9488">x</text>
          <line x1="0" y1="-7" x2="0" y2="-48" stroke="#0D9488" strokeWidth="1.8" />
          <text x="6" y="-44" fontSize="9.5" fontWeight="bold" fill="#0D9488">RN (y)</text>
          <line x1="0" y1="-7" x2="36" y2="-7" stroke="#D97706" strokeWidth="1.8" />
          <text x="38" y="-10" fontSize="9.5" fontWeight="bold" fill="#D97706">f</text>
        </g>
        <line x1="150" y1="74" x2="150" y2="124" stroke="#E11D48" strokeWidth="2.2" />
        <text x="156" y="122" fontSize="10" fontWeight="bold" fill="#E11D48">P</text>
        <text x="68" y="124" fontSize="9.5" fontWeight="bold" fill="#4F46E5">α</text>
      </svg>
    ),
  },
  'frenet-orbit': {
    caption: 'Schéma de situation — Trajectoire circulaire et repère de Frenet (uT, uN)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Trajectoire circulaire et repère de Frenet">
        <circle cx="160" cy="80" r="56" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1.6" />
        <circle cx="160" cy="80" r="14" fill="#4F46E5" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.4" />
        <text x="160" y="83" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4F46E5">O</text>
        <line x1="160" y1="80" x2="199" y2="40" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="2 2" />
        <text x="184" y="68" fontSize="8.5" fill="currentColor" opacity="0.75">r</text>
        <circle cx="199" cy="40" r="4.5" fill="#18181B" />
        <line x1="199" y1="40" x2="235" y2="76" stroke="#0D9488" strokeWidth="2.2" />
        <text x="239" y="80" fontSize="9.5" fontWeight="bold" fill="#0D9488">uT (v)</text>
        <line x1="199" y1="40" x2="174" y2="65" stroke="#E11D48" strokeWidth="2.2" />
        <text x="176" y="34" fontSize="9.5" fontWeight="bold" fill="#E11D48">uN (F / aN)</text>
      </svg>
    ),
  },
  pendulum: {
    caption: 'Schéma de situation — Pendule simple au passage par la verticale',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Pendule simple au point le plus bas">
        <line x1="120" y1="18" x2="200" y2="18" stroke="currentColor" strokeWidth="2.5" />
        <line x1="160" y1="18" x2="160" y2="108" stroke="currentColor" strokeWidth="1.6" />
        <path d="M98 85 Q 160 128, 222 85" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 3" />
        <circle cx="160" cy="108" r="7" fill="#4F46E5" fillOpacity="0.25" stroke="#4F46E5" strokeWidth="1.6" />
        <line x1="160" y1="101" x2="160" y2="62" stroke="#0D9488" strokeWidth="2.2" />
        <text x="167" y="68" fontSize="9.5" fontWeight="bold" fill="#0D9488">T (uN)</text>
        <line x1="160" y1="115" x2="160" y2="146" stroke="#E11D48" strokeWidth="2.2" />
        <text x="167" y="144" fontSize="9.5" fontWeight="bold" fill="#E11D48">P</text>
        <line x1="167" y1="108" x2="215" y2="108" stroke="#D97706" strokeWidth="2" />
        <text x="218" y="111" fontSize="9.5" fontWeight="bold" fill="#D97706">vB</text>
        <text x="148" y="60" fontSize="9" fill="currentColor" opacity="0.75">ℓ</text>
      </svg>
    ),
  },
  elevator: {
    caption: 'Schéma de situation — Bilan des forces sur le passager (axe vertical Oz)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Bilan des forces dans un ascenseur">
        <line x1="55" y1="138" x2="55" y2="20" stroke="#0D9488" strokeWidth="1.6" />
        <text x="42" y="26" fontSize="10" fontWeight="bold" fill="#0D9488">z</text>
        <rect x="115" y="20" width="90" height="118" rx="6" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" />
        <rect x="145" y="102" width="30" height="34" rx="4" fill="#4F46E5" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.4" />
        <line x1="160" y1="102" x2="160" y2="56" stroke="#0D9488" strokeWidth="2.2" />
        <text x="167" y="62" fontSize="9.5" fontWeight="bold" fill="#0D9488">RN</text>
        <line x1="160" y1="118" x2="160" y2="150" stroke="#E11D48" strokeWidth="2.2" />
        <text x="167" y="148" fontSize="9.5" fontWeight="bold" fill="#E11D48">P</text>
      </svg>
    ),
  },
  projectile: {
    caption: 'Schéma de situation — Mouvement parabolique dans un champ de pesanteur uniforme',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Trajectoire parabolique d'un projectile">
        <line x1="30" y1="135" x2="298" y2="135" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="30" y1="135" x2="30" y2="16" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <path d="M30 112 Q 150 6, 275 135" fill="none" stroke="#0D9488" strokeWidth="2.2" />
        <line x1="30" y1="112" x2="72" y2="75" stroke="#4F46E5" strokeWidth="2" />
        <text x="74" y="74" fontSize="9.5" fontWeight="bold" fill="#4F46E5">v₀ (α)</text>
        <circle cx="152" cy="59" r="3.5" fill="#E11D48" />
        <text x="152" y="49" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#E11D48">Sommet S (vy = 0)</text>
        <line x1="255" y1="30" x2="255" y2="56" stroke="#E11D48" strokeWidth="1.8" />
        <text x="262" y="48" fontSize="9.5" fontWeight="bold" fill="#E11D48">g</text>
        <text x="290" y="148" fontSize="9" fill="currentColor" opacity="0.7">x</text>
        <text x="18" y="24" fontSize="9" fill="currentColor" opacity="0.7">y</text>
      </svg>
    ),
  },
  capacitor: {
    caption: 'Schéma de situation — Condensateur plan et champ électrostatique uniforme E',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Condensateur plan et déviation d'une particule chargée">
        <line x1="70" y1="28" x2="235" y2="28" stroke="#E11D48" strokeWidth="3" />
        <text x="242" y="32" fontSize="9.5" fontWeight="bold" fill="#E11D48">+ + + (A)</text>
        <line x1="70" y1="124" x2="235" y2="124" stroke="#4F46E5" strokeWidth="3" />
        <text x="242" y="128" fontSize="9.5" fontWeight="bold" fill="#4F46E5">− − − (B)</text>
        <line x1="150" y1="36" x2="150" y2="66" stroke="#D97706" strokeWidth="1.8" />
        <text x="156" y="56" fontSize="9.5" fontWeight="bold" fill="#D97706">E</text>
        <line x1="24" y1="76" x2="70" y2="76" stroke="#0D9488" strokeWidth="2" />
        <path d="M70 76 Q 155 76, 235 44" fill="none" stroke="#0D9488" strokeWidth="2.2" />
        <line x1="235" y1="44" x2="295" y2="20" stroke="#0D9488" strokeDasharray="4 3" strokeWidth="1.6" />
        <text x="34" y="68" fontSize="9" fontWeight="bold" fill="#0D9488">v₀</text>
        <text x="150" y="144" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.75">Longueur L · Distance inter-plaques d</text>
      </svg>
    ),
  },
  'titrage-ph': {
    caption: 'Allure de courbe — Titrage pH-métrique (saut de pH à l’équivalence VE)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Allure de courbe de titrage pH-métrique">
        <line x1="35" y1="135" x2="295" y2="135" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="35" y1="135" x2="35" y2="16" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <path d="M35 112 C 110 108, 145 104, 158 76 C 170 46, 195 36, 285 32" fill="none" stroke="#4F46E5" strokeWidth="2.2" />
        <line x1="158" y1="76" x2="158" y2="135" stroke="#E11D48" strokeDasharray="3 3" strokeWidth="1.4" />
        <line x1="35" y1="76" x2="158" y2="76" stroke="#E11D48" strokeDasharray="3 3" strokeWidth="1.4" />
        <circle cx="158" cy="76" r="4" fill="#E11D48" />
        <text x="158" y="148" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#E11D48">VE</text>
        <text x="18" y="79" fontSize="9" fontWeight="bold" fill="#E11D48">pHE</text>
        <text x="275" y="148" fontSize="9" fill="currentColor" opacity="0.7">V (mL)</text>
        <text x="14" y="24" fontSize="9" fill="currentColor" opacity="0.7">pH</text>
      </svg>
    ),
  },
  'titrage-cond': {
    caption: 'Allure de courbe — Titrage conductimétrique σ = f(V) (rupture de pente à VE)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Courbe conductimétrique en V">
        <line x1="35" y1="135" x2="295" y2="135" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="35" y1="135" x2="35" y2="16" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <polyline points="42,36 162,108 282,42" fill="none" stroke="#0D9488" strokeWidth="2.4" />
        <line x1="162" y1="108" x2="162" y2="135" stroke="#E11D48" strokeDasharray="3 3" strokeWidth="1.4" />
        <circle cx="162" cy="108" r="4" fill="#E11D48" />
        <text x="162" y="148" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#E11D48">VE (équivalence)</text>
        <text x="14" y="24" fontSize="9.5" fill="currentColor" opacity="0.75">σ</text>
        <text x="275" y="148" fontSize="9" fill="currentColor" opacity="0.7">V (mL)</text>
      </svg>
    ),
  },
  'beer-lambert': {
    caption: 'Principe — Droite d’étalonnage Beer-Lambert A = k · c',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Droite d'étalonnage Beer-Lambert">
        <line x1="38" y1="132" x2="290" y2="132" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="38" y1="132" x2="38" y2="18" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="38" y1="132" x2="270" y2="28" stroke="#4F46E5" strokeWidth="2.2" />
        <line x1="38" y1="74" x2="167" y2="74" stroke="#E11D48" strokeDasharray="3 3" />
        <line x1="167" y1="74" x2="167" y2="132" stroke="#E11D48" strokeDasharray="3 3" />
        <circle cx="167" cy="74" r="4" fill="#E11D48" />
        <text x="16" y="77" fontSize="9" fontWeight="bold" fill="#E11D48">A</text>
        <text x="167" y="146" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#E11D48">c inconnue</text>
        <text x="22" y="24" fontSize="9" fill="currentColor" opacity="0.7">A</text>
        <text x="282" y="146" fontSize="9" fill="currentColor" opacity="0.7">c</text>
      </svg>
    ),
  },
  'ir-spectrum': {
    caption: 'Repère — Zones caractéristiques d’un spectre infrarouge (Transmittance %)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Zones d'un spectre infrarouge">
        <line x1="26" y1="132" x2="296" y2="132" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <line x1="26" y1="132" x2="26" y2="18" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
        <path d="M32 32 L 72 32 Q 96 105, 120 32 L 178 32 L 188 118 L 198 32 L 220 32 L 230 80 L 242 38 L 258 96 L 274 36 L 290 32" fill="none" stroke="#4F46E5" strokeWidth="2" />
        <text x="96" y="120" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0D9488">O-H large (~3200)</text>
        <text x="188" y="128" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#E11D48">C=O (~1715)</text>
        <text x="260" y="120" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.7">Empreinte</text>
        <text x="160" y="148" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.75">Nombre d’onde σ (cm⁻¹) décroissant →</text>
      </svg>
    ),
  },
  'doppler-radar': {
    caption: 'Schéma de situation — Effet Doppler / Double réflexion sous angle α',
    svg: (
      <svg viewBox="0 0 320 150" className="w-full max-w-md text-ink" role="img" aria-label="Schéma effet Doppler et radar sous angle alpha">
        <line x1="20" y1="108" x2="300" y2="108" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.8" />
        <rect x="55" y="90" width="44" height="18" rx="4" fill="#4F46E5" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.5" />
        <line x1="99" y1="99" x2="155" y2="99" stroke="#0D9488" strokeWidth="2.2" />
        <text x="159" y="103" fontSize="9.5" fontWeight="bold" fill="#0D9488">v</text>
        <rect x="242" y="30" width="24" height="18" rx="3" fill="#E11D48" fillOpacity="0.2" stroke="#E11D48" strokeWidth="1.5" />
        <text x="254" y="24" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#E11D48">Émetteur / Récepteur</text>
        <line x1="99" y1="99" x2="242" y2="39" stroke="#E11D48" strokeDasharray="4 3" strokeWidth="1.8" />
        <text x="148" y="87" fontSize="9.5" fontWeight="bold" fill="#D97706">α (ou θ)</text>
      </svg>
    ),
  },
  'sound-barrier': {
    caption: 'Schéma de situation — Propagation sphérique (atténuation géométrique + absorption)',
    svg: (
      <svg viewBox="0 0 320 145" className="w-full max-w-md text-ink" role="img" aria-label="Atténuation géométrique et par absorption">
        <circle cx="42" cy="72" r="8" fill="#4F46E5" fillOpacity="0.25" stroke="#4F46E5" strokeWidth="1.6" />
        <text x="42" y="100" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4F46E5">Source</text>
        <path d="M72 48 Q 86 72, 72 96" fill="none" stroke="#0D9488" strokeWidth="1.6" />
        <path d="M118 32 Q 140 72, 118 112" fill="none" stroke="#0D9488" strokeWidth="1.6" />
        <rect x="188" y="22" width="14" height="100" rx="2" fill="#D97706" fillOpacity="0.3" stroke="#D97706" strokeWidth="1.5" />
        <text x="195" y="135" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#D97706">Obstacle / Mur</text>
        <path d="M232 48 Q 244 72, 232 96" fill="none" stroke="#E11D48" strokeDasharray="3 2" strokeWidth="1.5" />
        <text x="266" y="75" fontSize="9" fontWeight="bold" fill="#E11D48">L final</text>
      </svg>
    ),
  },
  'diffraction-young': {
    caption: 'Montage optique — Laser → ouverture (a ou b) → écran à distance D',
    svg: (
      <svg viewBox="0 0 320 145" className="w-full max-w-md text-ink" role="img" aria-label="Dispositif optique de diffraction ou fentes d'Young">
        <rect x="16" y="62" width="38" height="20" rx="3" fill="#E11D48" fillOpacity="0.2" stroke="#E11D48" />
        <text x="35" y="75" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#E11D48">Laser</text>
        <line x1="54" y1="72" x2="112" y2="72" stroke="#E11D48" strokeWidth="2" />
        <line x1="112" y1="22" x2="112" y2="66" stroke="currentColor" strokeWidth="3" />
        <line x1="112" y1="78" x2="112" y2="122" stroke="currentColor" strokeWidth="3" />
        <text x="112" y="136" textAnchor="middle" fontSize="8.5" fill="currentColor">Fente(s) a / b</text>
        <line x1="112" y1="72" x2="272" y2="44" stroke="#E11D48" strokeOpacity="0.55" strokeDasharray="3 2" />
        <line x1="112" y1="72" x2="272" y2="100" stroke="#E11D48" strokeOpacity="0.55" strokeDasharray="3 2" />
        <line x1="272" y1="18" x2="272" y2="126" stroke="currentColor" strokeWidth="2.5" />
        <line x1="272" y1="44" x2="272" y2="100" stroke="#E11D48" strokeWidth="4" />
        <text x="292" y="75" fontSize="9" fontWeight="bold" fill="#E11D48">L / i</text>
        <text x="192" y="136" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">Distance D</text>
      </svg>
    ),
  },
  'cube-space': {
    caption: 'Repère de l’espace — Cube ABCDEFGH (sans échelle)',
    svg: (
      <svg viewBox="0 0 320 155" className="w-full max-w-md text-ink" role="img" aria-label="Cube ABCDEFGH dans un repère de l'espace">
        {/* Back face */}
        <rect x="125" y="24" width="90" height="80" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        {/* Front face */}
        <rect x="85" y="54" width="90" height="80" fill="none" stroke="currentColor" strokeWidth="1.6" />
        {/* Connecting edges */}
        <line x1="85" y1="54" x2="125" y2="24" stroke="currentColor" strokeWidth="1.4" />
        <line x1="175" y1="54" x2="215" y2="24" stroke="currentColor" strokeWidth="1.4" />
        <line x1="175" y1="134" x2="215" y2="104" stroke="currentColor" strokeWidth="1.4" />
        <line x1="85" y1="134" x2="125" y2="104" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
        {/* Vertices */}
        <text x="74" y="140" fontSize="9.5" fontWeight="bold" fill="#4F46E5">A</text>
        <text x="179" y="140" fontSize="9.5" fontWeight="bold" fill="currentColor">B</text>
        <text x="220" y="108" fontSize="9.5" fontWeight="bold" fill="currentColor">C</text>
        <text x="116" y="102" fontSize="9" fill="currentColor" opacity="0.7">D</text>
        <text x="74" y="54" fontSize="9.5" fontWeight="bold" fill="currentColor">E</text>
        <text x="179" y="54" fontSize="9.5" fontWeight="bold" fill="currentColor">F</text>
        <text x="220" y="26" fontSize="9.5" fontWeight="bold" fill="currentColor">G</text>
        <text x="116" y="24" fontSize="9" fill="currentColor" opacity="0.7">H</text>
      </svg>
    ),
  },
  'function-asymptotes': {
    caption: 'Repère graphique — Asymptote verticale x = a et asymptote horizontale y = ℓ',
    svg: (
      <svg viewBox="0 0 320 150" className="w-full max-w-md text-ink" role="img" aria-label="Courbe avec asymptotes verticale et horizontale">
        <line x1="25" y1="120" x2="295" y2="120" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="65" y1="138" x2="65" y2="14" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="145" y1="14" x2="145" y2="138" stroke="#E11D48" strokeDasharray="4 3" strokeWidth="1.4" />
        <line x1="25" y1="76" x2="295" y2="76" stroke="#0D9488" strokeDasharray="4 3" strokeWidth="1.4" />
        <path d="M32 82 Q 115 86, 138 136" fill="none" stroke="#4F46E5" strokeWidth="2.2" />
        <path d="M152 18 Q 170 68, 288 73" fill="none" stroke="#4F46E5" strokeWidth="2.2" />
        <text x="150" y="26" fontSize="9" fontWeight="bold" fill="#E11D48">x = a</text>
        <text x="268" y="69" fontSize="9" fontWeight="bold" fill="#0D9488">y = ℓ</text>
      </svg>
    ),
  },
  'maritime-map': {
    caption: 'Carte & coupe de référence — Routes maritimes, verrous stratégiques et ZEE (Montego Bay, 1982)',
    svg: (
      <svg viewBox="0 0 340 155" className="w-full max-w-md text-ink" role="img" aria-label="Schéma des routes maritimes, détroits et découpage de Montego Bay">
        <path d="M22 66 C 85 58, 130 76, 180 62 C 230 50, 275 72, 318 60" fill="none" stroke="#0D9488" strokeWidth="2.4" />
        <path d="M135 34 C 190 12, 248 14, 295 40" fill="none" stroke="#4F46E5" strokeDasharray="4 3" strokeWidth="1.5" />
        <text x="215" y="16" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#4F46E5">Routes arctiques (-40 %)</text>
        <circle cx="88" cy="66" r="3.5" fill="#D97706" />
        <text x="88" y="82" textAnchor="middle" fontSize="7.5" fill="currentColor">Panama</text>
        <circle cx="176" cy="63" r="3.5" fill="#D97706" />
        <text x="176" y="80" textAnchor="middle" fontSize="7.5" fill="currentColor">Suez / Bab el-M.</text>
        <circle cx="222" cy="59" r="3.5" fill="#D97706" />
        <text x="222" y="88" textAnchor="middle" fontSize="7.5" fill="currentColor">Ormuz</text>
        <circle cx="268" cy="64" r="3.5" fill="#D97706" />
        <text x="268" y="80" textAnchor="middle" fontSize="7.5" fill="currentColor">Malacca</text>
        {/* Montego Bay strip */}
        <rect x="20" y="106" width="52" height="32" rx="4" fill="#D97706" fillOpacity="0.18" stroke="#D97706" />
        <text x="46" y="125" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#D97706">Côte</text>
        <rect x="74" y="106" width="66" height="32" fill="#4F46E5" fillOpacity="0.16" />
        <text x="107" y="125" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#4F46E5">12 M (Souver.)</text>
        <rect x="142" y="106" width="96" height="32" fill="#0D9488" fillOpacity="0.16" />
        <text x="190" y="125" textAnchor="middle" fontSize="7.8" fontWeight="bold" fill="#0D9488">ZEE 200 M (Éco.)</text>
        <rect x="240" y="106" width="80" height="32" fill="currentColor" fillOpacity="0.08" />
        <text x="280" y="125" textAnchor="middle" fontSize="7.8" fill="currentColor">Haute mer (ONU)</text>
      </svg>
    ),
  },
};

export function ExerciseFigure({
  exercise,
  subject,
}: {
  exercise: Exercise;
  subject: SubjectId;
}) {
  const kind = detectFigureKind(exercise, subject);
  if (!kind) return null;
  const spec = FIGURE_SPECS[kind];

  return (
    <figure className="mt-4 flex flex-col items-center rounded-xl border border-border-subtle bg-canvas/70 p-4">
      {spec.svg}
      <figcaption className="mt-2 text-center text-[11px] font-medium text-ink-muted">
        {spec.caption}
      </figcaption>
    </figure>
  );
}
