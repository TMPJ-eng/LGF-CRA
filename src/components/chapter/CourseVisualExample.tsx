'use client';

import { Compass } from 'lucide-react';
import React, { useState } from 'react';

import { MathText } from '@/components/ui/MathText';

function InteractiveNewton() {
  const [view, setView] = useState<'incline' | 'frenet'>('incline');
  const [alphaDeg, setAlphaDeg] = useState(25);
  const rad = (alphaDeg * Math.PI) / 180;
  const ax = (9.81 * Math.sin(rad)).toFixed(2);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex gap-1.5 text-[11px]">
        <button
          type="button"
          onClick={() => setView('incline')}
          className={`rounded-lg border px-2.5 py-1 font-medium ${
            view === 'incline'
              ? 'border-ink bg-ink text-canvas'
              : 'border-border bg-subtle text-ink-secondary'
          }`}
        >
          Plan incliné (OCA / COD)
        </button>
        <button
          type="button"
          onClick={() => setView('frenet')}
          className={`rounded-lg border px-2.5 py-1 font-medium ${
            view === 'frenet'
              ? 'border-ink bg-ink text-canvas'
              : 'border-border bg-subtle text-ink-secondary'
          }`}
        >
          Repère de Frenet (uT, uN)
        </button>
      </div>

      {view === 'incline' ? (
        <>
          <svg viewBox="0 0 320 175" className="w-full text-ink" role="img" aria-label="Schéma du plan incliné avec triangles OCA et COD et projection du poids">
            {/* Horizontal base OA */}
            <line x1="25" y1="145" x2="295" y2="145" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
            {/* Inclined plane OC */}
            <line x1="25" y1="145" x2="270" y2={145 - Math.tan(rad) * 185} stroke="currentColor" strokeWidth="2.2" />
            {/* Vertical right edge CA */}
            <line x1="270" y1="145" x2="270" y2={145 - Math.tan(rad) * 185} stroke="currentColor" strokeOpacity="0.3" strokeDasharray="3 3" />
            {/* Block on slope */}
            <g transform={`translate(155, ${145 - Math.tan(rad) * 100}) rotate(${-alphaDeg})`}>
              <rect x="-14" y="-14" width="28" height="14" rx="2" fill="#4F46E5" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.4" />
              {/* Axis Ox along slope (downward) */}
              <line x1="0" y1="-7" x2="-65" y2="-7" stroke="#0D9488" strokeWidth="1.4" strokeDasharray="3 2" />
              <text x="-72" y="-10" fontSize="9" fontWeight="bold" fill="#0D9488">x</text>
              {/* Axis Oy perpendicular to slope */}
              <line x1="0" y1="-7" x2="0" y2="-52" stroke="#0D9488" strokeWidth="1.4" />
              <text x="5" y="-48" fontSize="9" fontWeight="bold" fill="#0D9488">RN (y)</text>
              {/* Friction f */}
              <line x1="0" y1="-7" x2="36" y2="-7" stroke="#D97706" strokeWidth="1.8" />
              <text x="38" y="-10" fontSize="9" fontWeight="bold" fill="#D97706">f</text>
              {/* Dotted -y line for angle alpha */}
              <line x1="0" y1="-7" x2="0" y2="48" stroke="currentColor" strokeOpacity="0.4" strokeDasharray="2 2" />
            </g>
            {/* Vertical weight P from block center */}
            <line
              x1="155"
              y1={145 - Math.tan(rad) * 100 - 7}
              x2="155"
              y2={145 - Math.tan(rad) * 100 + 48}
              stroke="#E11D48"
              strokeWidth="2.2"
            />
            <text x="160" y={145 - Math.tan(rad) * 100 + 48} fontSize="10" fontWeight="bold" fill="#E11D48">P</text>
            <text x="64" y="139" fontSize="9.5" fontWeight="bold" fill="#4F46E5">α = {alphaDeg}°</text>
            <text x="20" y="159" fontSize="8.5" fill="currentColor" opacity="0.7">O</text>
            <text x="266" y="159" fontSize="8.5" fill="currentColor" opacity="0.7">A</text>
            <text x="274" y={145 - Math.tan(rad) * 185 + 4} fontSize="8.5" fill="currentColor" opacity="0.7">C</text>
            <text x="160" y="168" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#4F46E5">
              Sans frottement : ax = g·sin({alphaDeg}°) = {ax} m·s⁻²
            </text>
          </svg>
          <div className="flex items-center justify-between gap-3 text-xs">
            <label htmlFor="incline-slider" className="font-medium text-ink-secondary">
              Angle de pente <span className="font-mono font-semibold text-ink">α = {alphaDeg}°</span>
            </label>
            <input
              id="incline-slider"
              type="range"
              min={10}
              max={45}
              step={1}
              value={alphaDeg}
              onChange={(e) => setAlphaDeg(Number(e.target.value))}
              className="w-36 accent-indigo-600"
            />
          </div>
        </>
      ) : (
        <svg viewBox="0 0 320 175" className="w-full text-ink" role="img" aria-label="Repère de Frenet sur une trajectoire circulaire">
          <circle cx="160" cy="95" r="64" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.6" />
          <circle cx="160" cy="95" r="4" fill="#4F46E5" />
          <text x="168" y="99" fontSize="9.5" fontWeight="bold" fill="#4F46E5">Centre O</text>
          {/* Point M at top-right */}
          <circle cx="205" cy="50" r="4.5" fill="#18181B" />
          <text x="214" y="46" fontSize="9.5" fontWeight="bold" fill="currentColor">M</text>
          {/* u_T tangent */}
          <line x1="205" y1="50" x2="245" y2="90" stroke="#0D9488" strokeWidth="2.2" />
          <text x="249" y="95" fontSize="9.5" fontWeight="bold" fill="#0D9488">uT (v)</text>
          {/* u_N centripetal */}
          <line x1="205" y1="50" x2="173" y2="82" stroke="#E11D48" strokeWidth="2.2" />
          <text x="172" y="62" fontSize="9.5" fontWeight="bold" fill="#E11D48">uN (aN = v²/r)</text>
          <text x="160" y="170" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.8">
            Circulaire uniforme : aT = dv/dt = 0 et a = aN·uN (centripète)
          </text>
        </svg>
      )}
    </div>
  );
}

function InteractiveDoppler() {
  const [view, setView] = useState<'waves' | 'radar'>('waves');
  const [speedRatio, setSpeedRatio] = useState(35); // % of c (visual)
  const shift = (speedRatio / 100) * 18;

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex gap-1.5 text-[11px]">
        <button
          type="button"
          onClick={() => setView('waves')}
          className={`rounded-lg border px-2.5 py-1 font-medium ${
            view === 'waves'
              ? 'border-ink bg-ink text-canvas'
              : 'border-border bg-subtle text-ink-secondary'
          }`}
        >
          Fronts d’onde Doppler
        </button>
        <button
          type="button"
          onClick={() => setView('radar')}
          className={`rounded-lg border px-2.5 py-1 font-medium ${
            view === 'radar'
              ? 'border-ink bg-ink text-canvas'
              : 'border-border bg-subtle text-ink-secondary'
          }`}
        >
          Radar routier (angle α)
        </button>
      </div>

      {view === 'waves' ? (
        <>
          <svg viewBox="0 0 320 155" className="w-full text-ink" role="img" aria-label="Compression et dilatation des fronts d'onde par effet Doppler">
            {[1, 2, 3, 4].map((k) => (
              <circle
                key={k}
                cx={160 - k * shift}
                cy="75"
                r={k * 16}
                fill="none"
                stroke="#4F46E5"
                strokeOpacity={1 - k * 0.16}
                strokeWidth="1.5"
              />
            ))}
            <circle cx="160" cy="75" r="5" fill="#E11D48" />
            <line x1="165" y1="75" x2="195" y2="75" stroke="#E11D48" strokeWidth="2" />
            <text x="198" y="79" fontSize="9.5" fontWeight="bold" fill="#E11D48">vS</text>
            <text x="58" y="144" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#D97706">
              Éloignement : λR &gt; λE (grave)
            </text>
            <text x="252" y="144" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">
              Approche : λR &lt; λE (aigu)
            </text>
          </svg>
          <div className="flex items-center justify-between gap-3 text-xs">
            <label htmlFor="doppler-slider" className="font-medium text-ink-secondary">
              Vitesse source <span className="font-mono font-semibold text-ink">vS / c = {speedRatio}%</span>
            </label>
            <input
              id="doppler-slider"
              type="range"
              min={0}
              max={60}
              step={5}
              value={speedRatio}
              onChange={(e) => setSpeedRatio(Number(e.target.value))}
              className="w-36 accent-indigo-600"
            />
          </div>
        </>
      ) : (
        <svg viewBox="0 0 320 165" className="w-full text-ink" role="img" aria-label="Schéma du radar routier avec angle alpha et double effet Doppler">
          {/* Road */}
          <line x1="20" y1="110" x2="300" y2="110" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
          {/* Car */}
          <rect x="60" y="92" width="46" height="18" rx="4" fill="#4F46E5" fillOpacity="0.2" stroke="#4F46E5" strokeWidth="1.5" />
          <line x1="106" y1="101" x2="162" y2="101" stroke="#0D9488" strokeWidth="2.2" />
          <text x="166" y="105" fontSize="9.5" fontWeight="bold" fill="#0D9488">v</text>
          {/* Radar */}
          <rect x="242" y="34" width="22" height="18" rx="3" fill="#E11D48" fillOpacity="0.2" stroke="#E11D48" strokeWidth="1.5" />
          <text x="253" y="28" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#E11D48">Radar</text>
          {/* Beam */}
          <line x1="106" y1="101" x2="242" y2="43" stroke="#E11D48" strokeDasharray="4 3" strokeWidth="1.8" />
          <text x="152" y="88" fontSize="9.5" fontWeight="bold" fill="#D97706">α = 25°</text>
          <text x="160" y="140" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="currentColor">
            Double effet Doppler (aller-retour) : |Δf| = (2 · v · cos α / c) · f₀
          </text>
        </svg>
      )}
    </div>
  );
}

function InteractiveDiffraction() {
  const [slitUm, setSlitUm] = useState(80);
  // lambda = 633 nm, D = 2.0 m => L(mm) = 2 * 633e-9 * 2.0 / (a * 1e-6) * 1000 = 2532 / a
  const widthMm = (2532 / slitUm).toFixed(1);
  const centralPx = Math.min(140, Math.max(34, (2532 / slitUm) * 2.6));
  const halfC = centralPx / 2;
  const sideW = centralPx / 2;

  return (
    <div className="w-full max-w-md space-y-3">
      <svg viewBox="0 0 320 150" className="w-full text-ink" role="img" aria-label="Simulation interactive de diffraction">
        <rect x="10" y="18" width="300" height="72" rx="8" fill="#18181B" />
        {/* Side lobes */}
        <rect x={160 - halfC - sideW - 8} y="42" width={sideW * 0.72} height="24" rx="12" fill="#EF4444" fillOpacity="0.45" />
        <rect x={160 + halfC + 8 + sideW * 0.28} y="42" width={sideW * 0.72} height="24" rx="12" fill="#EF4444" fillOpacity="0.45" />
        {/* Central spot */}
        <rect x={160 - halfC} y="38" width={centralPx} height="32" rx="16" fill="#EF4444" fillOpacity="0.92" />
        {/* Dimension arrow for L */}
        <line x1={160 - halfC} y1="108" x2={160 + halfC} y2="108" stroke="#E11D48" strokeWidth="1.8" />
        <line x1={160 - halfC} y1="100" x2={160 - halfC} y2="116" stroke="#E11D48" strokeWidth="1.4" />
        <line x1={160 + halfC} y1="100" x2={160 + halfC} y2="116" stroke="#E11D48" strokeWidth="1.4" />
        <text x="160" y="132" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#E11D48">
          L = {widthMm} mm (λ = 633 nm, D = 2,0 m)
        </text>
      </svg>
      <div className="flex items-center justify-between gap-3 text-xs">
        <label htmlFor="slit-slider" className="font-medium text-ink-secondary">
          Largeur fente <span className="font-mono font-semibold text-ink">a = {slitUm} µm</span>
        </label>
        <input
          id="slit-slider"
          type="range"
          min={40}
          max={160}
          step={5}
          value={slitUm}
          onChange={(e) => setSlitUm(Number(e.target.value))}
          className="w-36 accent-rose-600"
        />
      </div>
    </div>
  );
}

function InteractiveProjectile() {
  const [angleDeg, setAngleDeg] = useState(45);
  const v0 = 20; // m/s
  const g = 9.81;
  const rad = (angleDeg * Math.PI) / 180;
  const range = (v0 * v0 * Math.sin(2 * rad)) / g;
  const maxH = (v0 * v0 * Math.sin(rad) * Math.sin(rad)) / (2 * g);
  const maxRangeRef = (v0 * v0) / g; // ~40.77 m

  const pts: string[] = [];
  for (let i = 0; i <= 24; i += 1) {
    const x = (range * i) / 24;
    const y = x * Math.tan(rad) - (g * x * x) / (2 * v0 * v0 * Math.cos(rad) * Math.cos(rad));
    const sx = 28 + (x / maxRangeRef) * 265;
    const sy = 152 - (Math.max(0, y) / 22) * 124;
    pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }

  return (
    <div className="w-full max-w-md space-y-3">
      <svg viewBox="0 0 320 172" className="w-full text-ink" role="img" aria-label="Simulation interactive de trajectoire parabolique">
        <line x1="28" y1="152" x2="305" y2="152" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="28" y1="152" x2="28" y2="18" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <polyline points={pts.join(' ')} fill="none" stroke="#0D9488" strokeWidth="2.4" />
        <text x="165" y="24" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0D9488">
          Portée xP = {range.toFixed(1)} m · Flèche ymax = {maxH.toFixed(1)} m
        </text>
        <text x="295" y="166" fontSize="9" fill="currentColor" opacity="0.65">x (m)</text>
        <text x="14" y="24" fontSize="9" fill="currentColor" opacity="0.65">y</text>
      </svg>
      <div className="flex items-center justify-between gap-3 text-xs">
        <label htmlFor="angle-slider" className="font-medium text-ink-secondary">
          Angle de tir <span className="font-mono font-semibold text-ink">α = {angleDeg}°</span> (v₀ = 20 m/s)
        </label>
        <input
          id="angle-slider"
          type="range"
          min={15}
          max={75}
          step={1}
          value={angleDeg}
          onChange={(e) => setAngleDeg(Number(e.target.value))}
          className="w-36 accent-teal-600"
        />
      </div>
    </div>
  );
}

function InteractiveTitrage() {
  const [volMl, setVolMl] = useState(12.5);
  const ve = 12.5;
  // Smooth Henderson-like titration curve for weak acid (pKa = 4.8) by strong base
  const phAt = (v: number) => {
    if (v <= 0.1) return 2.9;
    if (v < ve - 0.6) return 4.8 + Math.log10(v / (ve - v));
    if (v <= ve + 0.6) return 8.4 + ((v - ve) / 0.6) * 2.4;
    return 11.4 + Math.log10(Math.max(0.2, (v - ve) / 10));
  };

  const pts: string[] = [];
  for (let i = 0; i <= 50; i += 1) {
    const v = (25 * i) / 50;
    const pH = Math.min(13.5, Math.max(2, phAt(v)));
    const sx = 32 + (v / 25) * 265;
    const sy = 152 - (pH / 14) * 130;
    pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }

  const curPh = Math.min(13.5, Math.max(2, phAt(volMl)));
  const cx = 32 + (volMl / 25) * 265;
  const cy = 152 - (curPh / 14) * 130;
  const phaseLabel =
    Math.abs(volMl - ve) <= 0.5
      ? 'Équivalence (V = VE)'
      : volMl < ve
        ? 'Avant équivalence (AH en excès)'
        : 'Après équivalence (HO⁻ en excès)';

  return (
    <div className="w-full max-w-md space-y-3">
      <svg viewBox="0 0 320 172" className="w-full text-ink" role="img" aria-label="Courbe interactive de titrage pH-métrique">
        <line x1="32" y1="152" x2="305" y2="152" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        <line x1="32" y1="152" x2="32" y2="18" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
        {/* VE marker */}
        <line x1={32 + 0.5 * 265} y1="22" x2={32 + 0.5 * 265} y2="152" stroke="#D97706" strokeDasharray="3 3" strokeOpacity="0.7" />
        <text x={32 + 0.5 * 265} y="165" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#D97706">VE = 12,5 mL</text>
        <polyline points={pts.join(' ')} fill="none" stroke="#4F46E5" strokeWidth="2.2" />
        <circle cx={cx} cy={cy} r="5" fill="#E11D48" />
        <text x="170" y="24" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#4F46E5">
          pH = {curPh.toFixed(1)} · {phaseLabel}
        </text>
        <text x="12" y="26" fontSize="9" fill="currentColor" opacity="0.65">pH</text>
      </svg>
      <div className="flex items-center justify-between gap-3 text-xs">
        <label htmlFor="titrage-slider" className="font-medium text-ink-secondary">
          Volume versé <span className="font-mono font-semibold text-ink">V = {volMl.toFixed(1)} mL</span>
        </label>
        <input
          id="titrage-slider"
          type="range"
          min={0}
          max={25}
          step={0.5}
          value={volMl}
          onChange={(e) => setVolMl(Number(e.target.value))}
          className="w-36 accent-indigo-600"
        />
      </div>
    </div>
  );
}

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
        <text x="168" y="33" fontSize="11" fontWeight="bold" fill="currentColor">M(xM ; yM ; zM)</text>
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
    title: 'Exemple graphique : asymptote horizontale $y = 2$ et verticale $x = a$',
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
        <text x="195" y="75" fontSize="11" fontWeight="bold" fill="var(--accent-math)">𝒞f</text>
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
    title: 'Exemple graphique : diagramme en bâtons de la loi binomiale $\\mathcal{B}(4 ; 0{,}5)$',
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
  methode: {
    title: 'Schéma méthode : construire une problématique (éviter le « pour / contre »)',
    caption:
      'En dissertation comme en explication de texte, on part d’une analyse précise des termes pour dégager un paradoxe, puis une progression en 3 temps.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Schéma de progression philosophique en 3 temps">
        <rect x="15" y="16" width="310" height="36" rx="8" fill="#D97706" fillOpacity="0.12" stroke="#D97706" strokeWidth="1.4" />
        <text x="170" y="38" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="currentColor">Analyse du sujet (ex : « Peut-on » = Morale / Politique / Possible)</text>
        <line x1="170" y1="52" x2="170" y2="70" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.4" />
        <rect x="18" y="72" width="92" height="52" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.35" />
        <text x="64" y="92" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#D97706">I. Thèse</text>
        <text x="64" y="109" textAnchor="middle" fontSize="8.5" fill="currentColor">Réponse évidente</text>
        <rect x="124" y="72" width="92" height="52" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.35" />
        <text x="170" y="92" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#D97706">II. Limites</text>
        <text x="170" y="109" textAnchor="middle" fontSize="8.5" fill="currentColor">Objections précises</text>
        <rect x="230" y="72" width="92" height="52" rx="8" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.35" />
        <text x="276" y="92" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#D97706">III. Dépassement</text>
        <text x="276" y="109" textAnchor="middle" fontSize="8.5" fill="currentColor">Distinction / nuance</text>
        <path d="M110 98 L122 98 M216 98 L228 98" stroke="#D97706" strokeWidth="1.6" />
        <rect x="45" y="142" width="250" height="32" rx="8" fill="#0D9488" fillOpacity="0.12" stroke="#0D9488" strokeWidth="1.2" />
        <text x="170" y="162" textAnchor="middle" fontSize="9.5" fill="currentColor">Explication de texte : Thèse + Problème + 2–3 mouvements (pas un saucisson !)</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Analyser les sens du sujet',
        text: 'Sur « Peut-on tout dire ? », distinguer les 3 sens de *pouvoir* : moral (est-ce bien ?), politique (censure / démocratie), et technique (le langage peut-il tout exprimer, ou faut-il l’art ?).',
      },
      {
        label: '2. Ne jamais faire un plan catalogue',
        text: 'On ne classe pas un « pour » puis un « contre » : chaque partie répond à la limite soulevée par la précédente en s’appuyant sur des exemples concrets et des auteurs.',
      },
    ],
  },
  'conscience-liberte': {
    title: 'Schéma conceptuel : Libre arbitre vs Déterminisme (Descartes, Spinoza, Kant)',
    caption:
      'La conscience nous rend-elle libres de nos choix, ou n’est-elle que l’illusion de la pierre qui ignore la cause qui la pousse ?',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Opposition Descartes, Spinoza et dépassement par Kant">
        <rect x="14" y="16" width="144" height="72" rx="8" fill="#4F46E5" fillOpacity="0.1" stroke="#4F46E5" strokeWidth="1.4" />
        <text x="86" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#4F46E5">I. Libre arbitre (Descartes)</text>
        <text x="86" y="51" textAnchor="middle" fontSize="8.5" fill="currentColor">Conscience réfléchie + Raison</text>
        <text x="86" y="66" textAnchor="middle" fontSize="8.5" fill="currentColor">+ Volonté → Responsabilité</text>
        <rect x="182" y="16" width="144" height="72" rx="8" fill="#E11D48" fillOpacity="0.1" stroke="#E11D48" strokeWidth="1.4" />
        <text x="254" y="34" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#E11D48">II. Déterminisme (Spinoza)</text>
        <text x="254" y="51" textAnchor="middle" fontSize="8.5" fill="currentColor">La pierre qui croit vouloir</text>
        <text x="254" y="66" textAnchor="middle" fontSize="8.5" fill="currentColor">Maîtres du soupçon (Marx, Freud)</text>
        <line x1="158" y1="52" x2="182" y2="52" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M86 88 L150 118 M254 88 L190 118" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" />
        <rect x="34" y="118" width="272" height="58" rx="8" fill="#D97706" fillOpacity="0.12" stroke="#D97706" strokeWidth="1.4" />
        <text x="170" y="138" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#D97706">III. Sortir de l’impasse (Spinoza & Kant)</text>
        <text x="170" y="155" textAnchor="middle" fontSize="8.5" fill="currentColor">Spinoza : connaître les causes pour cultiver la joie</text>
        <text x="170" y="168" textAnchor="middle" fontSize="8.5" fill="currentColor">Kant : Postulat de la raison pratique (indémontrable, mais nécessaire)</text>
      </svg>
    ),
    steps: [
      {
        label: '1. La distinction clé : conscience spontanée vs réfléchie',
        text: 'La conscience spontanée perçoit le présent immédiat ; la conscience réfléchie permet le recul (passé, futur, regret, bien/mal) qui fonde la responsabilité au tribunal.',
      },
      {
        label: '2. L’argument décisif de Kant (1781 / 1788)',
        text: 'La science ne connaît que les phénomènes régis par la causalité : elle ne peut ni prouver ni réfuter le libre arbitre. Il faut donc le **postuler** pour fonder la morale et le droit.',
      },
    ],
  },
  bonheur: {
    title: 'Schéma du cours : le pendule de Schopenhauer vs Kant & Épicure',
    caption:
      'Pour Schopenhauer, le désir est un manque (souffrance) et sa satisfaction un simple retour à l’état zéro suivi de l’ennui.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Oscillation entre souffrance et ennui selon Schopenhauer">
        {/* Horizontal axis: État zéro */}
        <line x1="25" y1="88" x2="315" y2="88" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 3" strokeWidth="1.2" />
        <text x="312" y="82" textAnchor="end" fontSize="8.5" fill="currentColor" opacity="0.7">État zéro (neutre)</text>
        {/* Curve: descent into lack/suffering then relief back to zero */}
        <path d="M35 88 Q 100 165, 165 88 Q 225 45, 290 88" fill="none" stroke="#E11D48" strokeWidth="2.2" />
        <circle cx="100" cy="126" r="4" fill="#E11D48" />
        <text x="100" y="148" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#E11D48">Manque / Souffrance</text>
        <circle cx="165" cy="88" r="4" fill="#0D9488" />
        <text x="165" y="106" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0D9488">Plaisir = fin de souffrance</text>
        <circle cx="228" cy="66" r="4" fill="#D97706" />
        <text x="228" y="54" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#D97706">Ennui (autre souffrance)</text>
        <rect x="25" y="160" width="290" height="22" rx="6" fill="#4F46E5" fillOpacity="0.1" />
        <text x="170" y="175" textAnchor="middle" fontSize="8.5" fill="currentColor">Objections : plaisir esthétique désintéressé (Kant) & désir imaginatif (Rousseau)</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Plaisir négatif & hubris (Schopenhauer)',
        text: 'Le plaisir est proportionnel au manque qui le précède : une fois comblé, on retombe dans l’ennui, d’où la démesure sans fin du désir (*hubris*).',
      },
      {
        label: '2. Les limites du pessimisme',
        text: 'Face à Schopenhauer, on peut opposer le **plaisir esthétique désintéressé** (contempler le Taj Mahal sans vouloir le posséder), la joie d’imaginer le désir (Rousseau) et la prudence (Épicure).',
      },
    ],
  },
  'crise-1929': {
    title: 'Schéma de l’engrenage : du krach de Wall Street (1929) à la crise mondiale',
    caption:
      'Une crise boursière américaine devient bancaire, puis économique, sociale et politique à l’échelle planétaire.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Engrenage de la crise de 1929">
        <rect x="12" y="18" width="96" height="48" rx="7" fill="#E11D48" fillOpacity="0.12" stroke="#E11D48" strokeWidth="1.3" />
        <text x="60" y="38" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#E11D48">24 oct. 1929</text>
        <text x="60" y="53" textAnchor="middle" fontSize="8" fill="currentColor">Krach Wall Street</text>
        <rect x="122" y="18" width="96" height="48" rx="7" fill="#D97706" fillOpacity="0.12" stroke="#D97706" strokeWidth="1.3" />
        <text x="170" y="38" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#D97706">Crise bancaire</text>
        <text x="170" y="53" textAnchor="middle" fontSize="8" fill="currentColor">50 % banques US</text>
        <rect x="232" y="18" width="96" height="48" rx="7" fill="#4F46E5" fillOpacity="0.12" stroke="#4F46E5" strokeWidth="1.3" />
        <text x="280" y="38" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#4F46E5">Mondialisation</text>
        <text x="280" y="53" textAnchor="middle" fontSize="8" fill="currentColor">Hawley-Smoot 1930</text>
        <path d="M108 42 L120 42 M218 42 L230 42 M280 66 L280 88" stroke="currentColor" strokeWidth="1.5" />
        <rect x="16" y="90" width="146" height="42" rx="7" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.3" />
        <text x="89" y="108" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">Choc social</text>
        <text x="89" y="122" textAnchor="middle" fontSize="8" fill="currentColor">24,9 % chômage US, Hoovervilles</text>
        <rect x="178" y="90" width="146" height="42" rx="7" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.3" />
        <text x="251" y="108" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">Réponses d’État</text>
        <text x="251" y="122" textAnchor="middle" fontSize="8" fill="currentColor">New Deal, Front pop., dictatures</text>
        <rect x="42" y="148" width="256" height="28" rx="6" fill="#0D9488" fillOpacity="0.12" />
        <text x="170" y="166" textAnchor="middle" fontSize="8.5" fill="currentColor">Seule l’URSS (économie fermée et planifiée) échappe à la dépression</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Mécanisme de propagation internationale',
        text: 'Les banques américaines rapatrient leurs capitaux (faillites en Autriche/Allemagne : *Kreditanstalt*) et la loi protectionniste **Hawley-Smoot (1930)** paralyse le commerce mondial et effondre les prix agricoles (café brésilien -45 %).',
      },
      {
        label: '2. Trois types de réponses politiques',
        text: 'Interventionnisme démocratique (**New Deal** keynésien de Roosevelt, **Front populaire** et accords Matignon de juin 1936) vs repli autoritaire/autarcique (**Hitler** 1933, **Vargas** *Estado Novo* 1937).',
      },
    ],
  },
  'regimes-totalitaires': {
    title: 'Schéma comparatif : les 4 piliers communs aux régimes totalitaires',
    caption:
      'Malgré des idéologies opposées (communisme en URSS, fascisme en Italie, nazisme en Allemagne), les pratiques de domination convergent.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Les 4 piliers des régimes totalitaires">
        <circle cx="170" cy="95" r="36" fill="#E11D48" fillOpacity="0.14" stroke="#E11D48" strokeWidth="1.6" />
        <text x="170" y="92" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#E11D48">ÉTAT</text>
        <text x="170" y="105" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#E11D48">TOTALITAIRE</text>
        <rect x="10" y="14" width="122" height="44" rx="7" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.3" />
        <text x="71" y="32" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">1. Chef & Parti unique</text>
        <text x="71" y="46" textAnchor="middle" fontSize="7.8" fill="currentColor">Vojd / Duce / Führer</text>
        <rect x="208" y="14" width="122" height="44" rx="7" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.3" />
        <text x="269" y="32" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">2. Homme nouveau</text>
        <text x="269" y="46" textAnchor="middle" fontSize="7.8" fill="currentColor">Prolétaire / Guerrier / Aryen</text>
        <rect x="10" y="132" width="122" height="44" rx="7" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.3" />
        <text x="71" y="150" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">3. Embrigadement</text>
        <text x="71" y="164" textAnchor="middle" fontSize="7.8" fill="currentColor">Jeunesses, propagande, KdF</text>
        <rect x="208" y="132" width="122" height="44" rx="7" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.3" />
        <text x="269" y="150" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">4. Terreur de masse</text>
        <text x="269" y="164" textAnchor="middle" fontSize="7.8" fill="currentColor">NKVD/Goulag · Gestapo/SS</text>
        <path d="M132 48 L146 68 M208 48 L194 68 M132 142 L146 122 M208 142 L194 122" stroke="#E11D48" strokeOpacity="0.6" strokeWidth="1.4" />
      </svg>
    ),
    steps: [
      {
        label: '1. Points communs vs spécificités',
        text: 'Tous détruisent les libertés et instaurent un parti unique, mais l’URSS cible des ennemis de classe (*koulaks*, bourgeois), tandis que le nazisme repose sur un racisme biologique antisémite (*Mein Kampf*, lois de Nuremberg 1935).',
      },
      {
        label: '2. Marche à la guerre (1936–1939)',
        text: 'Remilitarisation de la Rhénanie (1936), guerre d’Espagne (Guernica, avril 1937), *Anschluss* et Sudètes (1938), puis pacte germano-soviétique du 23 août 1939.',
      },
    ],
  },
  'seconde-guerre-mondiale': {
    title: 'Frise chronologique : les 3 phases et le tournant de 1942–1943',
    caption:
      'Un conflit mondialisé en 1941 (Barbarossa + Pearl Harbor), renversé par le « grand arsenal des démocraties » et Stalingrad.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Frise des 3 phases de la Seconde Guerre mondiale">
        <line x1="20" y1="82" x2="320" y2="82" stroke="currentColor" strokeWidth="2" />
        {/* Phase 1 */}
        <rect x="20" y="24" width="100" height="44" rx="6" fill="#E11D48" fillOpacity="0.14" stroke="#E11D48" />
        <text x="70" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#E11D48">1939 – 1942</text>
        <text x="70" y="56" textAnchor="middle" fontSize="7.8" fill="currentColor">Victoires de l’Axe</text>
        {/* Phase 2 */}
        <rect x="128" y="24" width="84" height="44" rx="6" fill="#D97706" fillOpacity="0.16" stroke="#D97706" />
        <text x="170" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#D97706">1942 – 1943</text>
        <text x="170" y="56" textAnchor="middle" fontSize="7.8" fill="currentColor">Tournant mondial</text>
        {/* Phase 3 */}
        <rect x="220" y="24" width="100" height="44" rx="6" fill="#0D9488" fillOpacity="0.14" stroke="#0D9488" />
        <text x="270" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">1943 – 1945</text>
        <text x="270" y="56" textAnchor="middle" fontSize="7.8" fill="currentColor">Victoires Alliées</text>
        {/* Key markers below */}
        <circle cx="38" cy="82" r="3.5" fill="#E11D48" />
        <text x="38" y="100" textAnchor="middle" fontSize="7.5" fill="currentColor">1er sept. 39</text>
        <text x="38" y="112" textAnchor="middle" fontSize="7" fill="currentColor">Pologne</text>
        <circle cx="96" cy="82" r="3.5" fill="#E11D48" />
        <text x="96" y="100" textAnchor="middle" fontSize="7.5" fill="currentColor">1941</text>
        <text x="96" y="112" textAnchor="middle" fontSize="7" fill="currentColor">Barbarossa/Pearl H.</text>
        <circle cx="170" cy="82" r="4" fill="#D97706" />
        <text x="170" y="100" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#D97706">Midway / Stalingrad</text>
        <text x="170" y="112" textAnchor="middle" fontSize="7" fill="currentColor">El-Alamein (nov. 42)</text>
        <circle cx="248" cy="82" r="3.5" fill="#0D9488" />
        <text x="248" y="100" textAnchor="middle" fontSize="7.5" fill="currentColor">6 juin 44</text>
        <text x="248" y="112" textAnchor="middle" fontSize="7" fill="currentColor">Overlord</text>
        <circle cx="305" cy="82" r="3.5" fill="#0D9488" />
        <text x="305" y="100" textAnchor="middle" fontSize="7.5" fill="currentColor">8 mai / 2 sept. 45</text>
        <text x="305" y="112" textAnchor="middle" fontSize="7" fill="currentColor">Capitulations</text>
        <rect x="20" y="136" width="300" height="38" rx="6" fill="currentColor" fillOpacity="0.06" />
        <text x="170" y="152" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="currentColor">Guerre d’anéantissement : Shoah (6 M) & génocide tzigane</text>
        <text x="170" y="166" textAnchor="middle" fontSize="8" fill="currentColor">France : Armistice 22 juin 40 · Vichy (collaboration) vs Résistance (De Gaulle, CNR)</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Distinguer guerre totale et guerre d’anéantissement',
        text: '**Guerre totale** : mobilisation de toutes les ressources (ex : *Victory Program*). **Guerre d’anéantissement** : effacement de la distinction civil/militaire et extermination idéologique (Einsatzgruppen 1941, Wannsee janv. 1942, Auschwitz-Birkenau).',
      },
      {
        label: '2. La France déchirée (1940–1944)',
        text: 'Régime autoritaire de Vichy (collaboration de Montoire, statut des Juifs, Vel’ d’Hiv 1942, Milice, STO 1943) face à la France libre (18 juin 1940) et au CNR unifié par Jean Moulin.',
      },
    ],
  },
  'mers-oceans-mondialisation': {
    title: 'Schéma géo : la grande route maritime circumterrestre & ses verrous',
    caption:
      '90 % du commerce mondial et 99 % des flux numériques (1,3 million de km de câbles) relient les pôles de la Triade via des détroits et canaux clés.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Route maritime mondiale, façades et passages stratégiques">
        {/* Main maritime route */}
        <path d="M25 102 C 75 95, 115 110, 170 98 C 225 86, 265 106, 315 96" fill="none" stroke="#0D9488" strokeWidth="2.6" />
        {/* Arctic route */}
        <path d="M135 58 C 195 28, 255 32, 305 64" fill="none" stroke="#4F46E5" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="225" y="28" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#4F46E5">Route arctique NE (-40 % temps, été)</text>
        {/* 3 poles */}
        <rect x="14" y="64" width="68" height="28" rx="6" fill="#0D9488" fillOpacity="0.14" stroke="#0D9488" />
        <text x="48" y="81" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="currentColor">Am. Nord</text>
        <rect x="112" y="60" width="76" height="28" rx="6" fill="#0D9488" fillOpacity="0.14" stroke="#0D9488" />
        <text x="150" y="77" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="currentColor">Northern Range</text>
        <rect x="252" y="64" width="74" height="28" rx="6" fill="#E11D48" fillOpacity="0.14" stroke="#E11D48" />
        <text x="289" y="81" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#E11D48">Asie orient.</text>
        {/* Chokepoints */}
        <circle cx="88" cy="102" r="4" fill="#D97706" />
        <text x="88" y="120" textAnchor="middle" fontSize="7.5" fill="currentColor">Panama</text>
        <circle cx="178" cy="96" r="4" fill="#D97706" />
        <text x="178" y="114" textAnchor="middle" fontSize="7.5" fill="currentColor">Suez / Bab el-M.</text>
        <circle cx="222" cy="94" r="4" fill="#D97706" />
        <text x="222" y="125" textAnchor="middle" fontSize="7.5" fill="currentColor">Ormuz (40% pétrole)</text>
        <circle cx="262" cy="98" r="4" fill="#D97706" />
        <text x="262" y="114" textAnchor="middle" fontSize="7.5" fill="currentColor">Malacca</text>
        <rect x="20" y="144" width="300" height="32" rx="6" fill="currentColor" fillOpacity="0.06" />
        <text x="170" y="158" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="currentColor">15 des 20 premiers ports mondiaux sont chinois</text>
        <text x="170" y="170" textAnchor="middle" fontSize="7.8" fill="currentColor">Nouvelles routes de la soie (Xi Jinping, 2013) · Conteneurisation & ZIP</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Chiffres clés à retenir',
        text: '**90 %** des échanges commerciaux, **99 %** des flux numériques (câbles sous-marins dont 40 % commandés par les GAFAM, ex : *Marea*), **30 %** des hydrocarbures offshore et **32 %** des stocks halieutiques surexploités.',
      },
      {
        label: '2. Recompositions actuelles',
        text: 'Basculement vers l’Asie orientale (15/20 plus grands ports en Chine), vulnérabilité des détroits (Houthis à Bab el-Mandeb) et ouverture estivale des routes arctiques (Nord-Est / Nord-Ouest).',
      },
    ],
  },
  'mers-oceans-appropriation': {
    title: 'Coupe schématique : le droit de la mer (Convention de Montego Bay, 1982)',
    caption:
      'La souveraineté de l’État riverain décroît de la côte vers le large, de la mer territoriale (12 milles) à la ZEE (200 milles) puis à la haute mer.',
    svg: (
      <svg viewBox="0 0 340 190" className="w-full max-w-md text-ink" role="img" aria-label="Découpage maritime de Montego Bay 1982">
        {/* Coastline & seabed */}
        <path d="M12 52 L58 52 L82 108 L210 128 L255 156 L328 156 L328 176 L12 176 Z" fill="#D97706" fillOpacity="0.18" stroke="#D97706" strokeWidth="1.2" />
        {/* Sea level */}
        <line x1="58" y1="68" x2="328" y2="68" stroke="#0D9488" strokeWidth="2" />
        {/* Vertical zone boundaries */}
        <line x1="112" y1="30" x2="112" y2="120" stroke="#4F46E5" strokeDasharray="3 2" strokeWidth="1.3" />
        <line x1="215" y1="30" x2="215" y2="140" stroke="#0D9488" strokeDasharray="3 2" strokeWidth="1.3" />
        <line x1="265" y1="95" x2="265" y2="162" stroke="#D97706" strokeDasharray="3 2" strokeWidth="1.2" />
        {/* Labels */}
        <text x="34" y="46" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="currentColor">Terre</text>
        <text x="85" y="42" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#4F46E5">Mer territ.</text>
        <text x="85" y="54" textAnchor="middle" fontSize="7.8" fill="currentColor">12 milles</text>
        <text x="164" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0D9488">ZEE (200 milles)</text>
        <text x="164" y="54" textAnchor="middle" fontSize="7.8" fill="currentColor">Souveraineté économique</text>
        <text x="272" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">Haute mer</text>
        <text x="272" y="54" textAnchor="middle" fontSize="7.8" fill="currentColor">Libre circulation (ONU)</text>
        <text x="200" y="168" textAnchor="middle" fontSize="7.8" fill="currentColor">Plateau continental étendu (jusqu’à 350 milles) : sous-sol uniquement</text>
      </svg>
    ),
    steps: [
      {
        label: '1. Mer territoriale (12 milles) vs ZEE (200 milles)',
        text: 'Dans la **mer territoriale**, la souveraineté est totale (droit de passage inoffensif). Dans la **ZEE** (~370 km), l’État riverain a le monopole de l’exploitation des ressources (pêche, hydrocarbures), mais la circulation reste libre.',
      },
      {
        label: '2. Enjeux & tensions (ex : Océan Arctique)',
        text: 'Fonte de la banquise = revendications de plateaux continentaux étendus (Russie, Canada, Danemark, Norvège, États-Unis), exploitation d’hydrocarbures et enjeux de protection environnementale.',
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
          {chapterSlug === 'newton' ? (
            <InteractiveNewton />
          ) : chapterSlug === 'sons-doppler' ? (
            <InteractiveDoppler />
          ) : chapterSlug === 'diffraction-interferences' ? (
            <InteractiveDiffraction />
          ) : chapterSlug === 'champ-uniforme' ? (
            <InteractiveProjectile />
          ) : chapterSlug === 'methodes-chimiques-analyse' ? (
            <InteractiveTitrage />
          ) : (
            spec.svg
          )}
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
