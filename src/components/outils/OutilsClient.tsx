'use client';

import {
  ArrowLeftRight,
  BookMarked,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Landmark,
  Scale,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';

import { MathText } from '@/components/ui/MathText';
import {
  type BacOptionInput,
  type BacSessionYear,
  computeBacSimulation,
  computeSigFigOperation,
  convertSiPrefix,
  convertTrapUnit,
  countSigFigs,
  getBacCoefficients,
  HISTOIRE_TIMELINE,
  PHILO_REPERES,
  SI_PREFIXES,
  SIG_FIG_DRILLS,
  type SigFigOp,
  SOS_PREMIERE_FICHES,
  UNIT_TRAPS,
} from '@/lib/outils-data';

type ToolTab = 'cs' | 'unites' | 'sos' | 'philo' | 'histoire' | 'bac';

export function OutilsClient() {
  const [activeTab, setActiveTab] = useState<ToolTab>('cs');

  // --- 1. Chiffres significatifs ---
  const [csA, setCsA] = useState('12,4');
  const [csB, setCsB] = useState('0,032');
  const [csOp, setCsOp] = useState<SigFigOp>('mul');
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillInput, setDrillInput] = useState('');
  const [drillChecked, setDrillChecked] = useState<boolean | null>(null);

  const csResult = useMemo(() => computeSigFigOperation(csA, csB, csOp), [csA, csB, csOp]);
  const csAnalysisA = useMemo(() => countSigFigs(csA), [csA]);
  const csAnalysisB = useMemo(() => countSigFigs(csB), [csB]);

  // --- 2. Unités SI ---
  const [siVal, setSiVal] = useState('2.5');
  const [fromExp, setFromExp] = useState(-3);
  const [toExp, setToExp] = useState(0);
  const [trapValues, setTrapValues] = useState<Record<string, string>>({
    'vitesse-kmh-ms': '90',
    'volume-l-m3': '2.5',
    'energie-ev-j': '13.6',
    'temperature-c-k': '25',
  });
  const [trapDir, setTrapDir] = useState<Record<string, 'forward' | 'reverse'>>({});

  // --- 3. SOS Première ---
  const [sosFilter, setSosFilter] = useState<'all' | 'mathematiques' | 'physique-chimie'>('all');

  // --- 4. Repères Philo ---
  const [philoQuery, setPhiloQuery] = useState('');

  // --- 5. Frise Histoire ---
  const [histoireTheme, setHistoireTheme] = useState<0 | 1 | 2 | 3 | 4>(0);

  // --- 6. Simulateur Bac ---
  const [bacSession, setBacSession] = useState<BacSessionYear>(2026);
  const [grades, setGrades] = useState<Record<string, number>>({
    spe1: 15,
    spe2: 14,
    philo: 12,
    grand_oral: 15,
    francais_ecrit: 13,
    francais_oral: 15,
    maths_anticipe: 14,
    spe_abandonnee: 13,
    histoire_geo: 13,
    lva: 14,
    lvb: 13,
    ens_sci: 14,
    eps: 15,
    emc: 15,
  });
  const [optionEnabled, setOptionEnabled] = useState(false);
  const [optionGrade, setOptionGrade] = useState(15);
  const [optionCoeff, setOptionCoeff] = useState<2 | 4>(2);

  const bacGrid = useMemo(() => getBacCoefficients(bacSession), [bacSession]);
  const bacSim = useMemo(() => {
    const opts: BacOptionInput[] = optionEnabled
      ? [{ label: 'Option facultative', coeff: optionCoeff, grade: optionGrade }]
      : [];
    return computeBacSimulation(bacSession, grades, opts);
  }, [bacSession, grades, optionEnabled, optionCoeff, optionGrade]);

  const currentDrill = SIG_FIG_DRILLS[drillIdx];
  const checkDrill = (e: React.FormEvent) => {
    e.preventDefault();
    const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, '').replace('.', ',');
    setDrillChecked(norm(drillInput) === norm(currentDrill.expectedAnswer));
  };

  const filteredPhilo = useMemo(() => {
    const q = philoQuery.trim().toLowerCase();
    if (!q) return PHILO_REPERES;
    return PHILO_REPERES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.notions.some((n) => n.toLowerCase().includes(q)) ||
        r.pairs.some(
          (p) => p.term.toLowerCase().includes(q) || p.definition.toLowerCase().includes(q)
        )
    );
  }, [philoQuery]);

  const filteredHistoire = useMemo(() => {
    if (histoireTheme === 0) return HISTOIRE_TIMELINE;
    return HISTOIRE_TIMELINE.filter((ev) => ev.themeNumber === histoireTheme);
  }, [histoireTheme]);

  const tabs: Array<{ id: ToolTab; label: string; icon: React.ReactNode }> = [
    { id: 'cs', label: 'Chiffres significatifs', icon: <Calculator className="h-3.5 w-3.5" /> },
    { id: 'unites', label: 'Unités SI', icon: <ArrowLeftRight className="h-3.5 w-3.5" /> },
    { id: 'sos', label: 'SOS Première', icon: <Sparkles className="h-3.5 w-3.5" /> },
    { id: 'philo', label: '31 Repères Philo', icon: <Scale className="h-3.5 w-3.5" /> },
    { id: 'histoire', label: 'Frise Histoire', icon: <Landmark className="h-3.5 w-3.5" /> },
    { id: 'bac', label: 'Simulateur Bac', icon: <GraduationCap className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Utilitaires & Méthodes
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink">Boîte à Outils Bac</h1>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-1.5 rounded-xl border border-border bg-subtle/60 p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            data-testid={`outil-tab-${t.id}`}
            onClick={() => setActiveTab(t.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all ${
              activeTab === t.id
                ? 'bg-surface text-ink shadow-xs'
                : 'text-ink-secondary hover:bg-surface/50 hover:text-ink'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* 1. Chiffres significatifs */}
      {activeTab === 'cs' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
            <h2 className="text-base font-semibold text-ink">Calculateur de chiffres significatifs</h2>
            <p className="mt-1 text-xs text-ink-secondary">
              Saisis deux mesures (décimal ou notation scientifique{' '}
              <code className="rounded bg-subtle px-1 py-0.5 font-mono">3.0e-4</code>) et choisis
              l’opération.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <div>
                <label className="mb-1 block text-xs text-ink-muted">
                  Valeur A {csAnalysisA.sigFigs ? `(${csAnalysisA.sigFigs} CS)` : ''}
                </label>
                <input
                  type="text"
                  value={csA}
                  onChange={(e) => setCsA(e.target.value)}
                  className="w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm text-ink"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ink-muted">Op.</label>
                <select
                  value={csOp}
                  onChange={(e) => setCsOp(e.target.value as SigFigOp)}
                  className="rounded-xl border border-border bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option value="mul">×</option>
                  <option value="div">÷</option>
                  <option value="add">+</option>
                  <option value="sub">−</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-ink-muted">
                  Valeur B {csAnalysisB.sigFigs ? `(${csAnalysisB.sigFigs} CS)` : ''}
                </label>
                <input
                  type="text"
                  value={csB}
                  onChange={(e) => setCsB(e.target.value)}
                  className="w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm text-ink"
                />
              </div>
            </div>

            {csResult.ok ? (
              <div className="mt-5 rounded-xl border border-border-subtle bg-subtle/60 p-4">
                <p className="text-xs text-ink-muted">Résultat arrondi aux CS adaptés</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-ink">
                  {csResult.formattedDecimal}
                </p>
                {csResult.formattedScientific !== csResult.formattedDecimal && (
                  <p className="mt-0.5 font-mono text-xs text-ink-secondary">
                    Notation scientifique : {csResult.formattedScientific}
                  </p>
                )}
                <p className="mt-2 text-xs text-ink-secondary">{csResult.explanation}</p>
              </div>
            ) : (
              <p className="mt-4 text-xs text-rose-600 dark:text-rose-400">{csResult.error}</p>
            )}
          </div>

          {/* Trainer */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">Entraîneur rapide</h2>
              <span className="font-mono text-xs text-ink-muted">
                {drillIdx + 1} / {SIG_FIG_DRILLS.length}
              </span>
            </div>
            <p className="mt-3 text-sm font-medium text-ink">{currentDrill.prompt}</p>
            <form onSubmit={checkDrill} className="mt-4 flex gap-2">
              <input
                type="text"
                value={drillInput}
                onChange={(e) => {
                  setDrillInput(e.target.value);
                  setDrillChecked(null);
                }}
                placeholder="Ta réponse…"
                className="flex-1 rounded-xl border border-border bg-canvas px-3.5 py-2 font-mono text-sm text-ink"
              />
              <button
                type="submit"
                className="rounded-xl bg-ink px-4 py-2 text-xs font-medium text-canvas"
              >
                Vérifier
              </button>
            </form>
            {drillChecked !== null && (
              <div
                className={`mt-4 rounded-xl border p-3.5 text-xs ${
                  drillChecked
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                }`}
              >
                <p className="flex items-center gap-1.5 font-semibold">
                  {drillChecked ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  {drillChecked
                    ? 'Exact !'
                    : `Attendu : ${currentDrill.expectedAnswer}`}
                </p>
                <p className="mt-1 opacity-90">{currentDrill.explanation}</p>
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setDrillIdx((i) => (i + 1) % SIG_FIG_DRILLS.length);
                  setDrillInput('');
                  setDrillChecked(null);
                }}
                className="rounded-lg border border-border bg-subtle px-3 py-1.5 text-xs font-medium text-ink"
              >
                Question suivante →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Unités SI & Pièges */}
      {activeTab === 'unites' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
            <h2 className="text-base font-semibold text-ink">Convertisseur de préfixes SI (10⁻¹² à 10¹²)</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs text-ink-muted">Valeur</label>
                <input
                  type="number"
                  step="any"
                  value={siVal}
                  onChange={(e) => setSiVal(e.target.value)}
                  className="w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm text-ink"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-ink-muted">Préfixe d’origine</label>
                <select
                  value={fromExp}
                  onChange={(e) => setFromExp(Number(e.target.value))}
                  className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm text-ink"
                >
                  {SI_PREFIXES.map((p) => (
                    <option key={p.exponent} value={p.exponent}>
                      {p.symbol || '(unité)'} — {p.name} ({p.factorLabel})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-ink-muted">Préfixe cible</label>
                <select
                  value={toExp}
                  onChange={(e) => setToExp(Number(e.target.value))}
                  className="w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm text-ink"
                >
                  {SI_PREFIXES.map((p) => (
                    <option key={p.exponent} value={p.exponent}>
                      {p.symbol || '(unité)'} — {p.name} ({p.factorLabel})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 rounded-xl border border-border-subtle bg-subtle/60 px-4 py-3 font-mono text-lg font-semibold text-ink">
              Résultat :{' '}
              {Number.isFinite(Number(siVal))
                ? convertSiPrefix(Number(siVal), fromExp, toExp).toExponential(4)
                : '—'}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {UNIT_TRAPS.map((trap) => {
              const dir = trapDir[trap.id] ?? 'forward';
              const raw = Number(trapValues[trap.id] ?? '1');
              const converted = Number.isFinite(raw) ? convertTrapUnit(trap.id, raw, dir) : NaN;
              const fromLabel = dir === 'forward' ? trap.fromUnit : trap.toUnit;
              const toLabel = dir === 'forward' ? trap.toUnit : trap.fromUnit;

              return (
                <div
                  key={trap.id}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-ink">{trap.title}</h3>
                    <button
                      type="button"
                      onClick={() =>
                        setTrapDir((prev) => ({
                          ...prev,
                          [trap.id]: dir === 'forward' ? 'reverse' : 'forward',
                        }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-subtle px-2.5 py-1 text-[11px] font-medium text-ink"
                    >
                      <ArrowLeftRight className="h-3 w-3" />
                      Inverser
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">{trap.ruleSummary}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <input
                      type="number"
                      step="any"
                      value={trapValues[trap.id] ?? ''}
                      onChange={(e) =>
                        setTrapValues((prev) => ({ ...prev, [trap.id]: e.target.value }))
                      }
                      className="w-28 rounded-lg border border-border bg-canvas px-2.5 py-1.5 font-mono text-sm text-ink"
                    />
                    <span className="text-xs text-ink-muted">{fromLabel} =</span>
                    <span className="font-mono text-sm font-semibold text-ink">
                      {Number.isFinite(converted) ? converted.toPrecision(4) : '—'} {toLabel}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[11px] text-amber-700 dark:text-amber-300">
                    Piège : {trap.trap}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. SOS Première */}
      {activeTab === 'sos' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            {(['all', 'mathematiques', 'physique-chimie'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setSosFilter(f)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  sosFilter === f
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-border bg-surface text-ink-secondary'
                }`}
              >
                {f === 'all' ? 'Toutes' : f === 'mathematiques' ? 'Maths' : 'Physique-Chimie'}
              </button>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {SOS_PREMIERE_FICHES.filter(
              (s) => sosFilter === 'all' || s.subject === sosFilter
            ).map((fiche) => (
              <div
                key={fiche.id}
                className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <BookMarked className="h-4 w-4 text-ink-muted" />
                  <h3 className="text-sm font-semibold text-ink">{fiche.title}</h3>
                </div>
                <p className="mt-1.5 text-xs text-ink-secondary">
                  <MathText text={fiche.summary} />
                </p>
                <div className="mt-3 space-y-1.5 rounded-xl bg-subtle/60 p-3 text-sm">
                  {fiche.formulasLatex.map((f, i) => (
                    <div key={i}>
                      <MathText text={`$${f}$`} />
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink-secondary">
                  <strong className="text-ink">Exemple : </strong>
                  <MathText text={`$${fiche.exampleLatex}$`} />
                </p>
                <p className="mt-1.5 text-xs text-amber-700 dark:text-amber-300">
                  <strong>Piège :</strong> <MathText text={fiche.trap} />
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. 31 Repères Philo */}
      {activeTab === 'philo' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-ink-muted" />
            <input
              type="text"
              value={philoQuery}
              onChange={(e) => setPhiloQuery(e.target.value)}
              placeholder="Filtrer les 31 repères (ex: en droit, absolu, essence…)"
              className="w-full rounded-xl border border-border bg-surface py-2 pl-9 pr-3 text-sm text-ink"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredPhilo.map((rep) => (
              <div
                key={rep.id}
                className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-ink">
                    {rep.number}. {rep.title}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {rep.notions.slice(0, 2).map((n) => (
                      <span
                        key={n}
                        className="rounded bg-subtle px-2 py-0.5 text-[10px] text-ink-muted"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-ink-secondary">
                  {rep.pairs.map((p) => (
                    <li key={p.term}>
                      <strong className="text-ink">{p.term} :</strong> {p.definition}
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-[11px] italic text-ink-muted">Ex : {rep.example}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Frise Histoire */}
      {activeTab === 'histoire' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {([0, 1, 2, 3, 4] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setHistoireTheme(t)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  histoireTheme === t
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-border bg-surface text-ink-secondary'
                }`}
              >
                {t === 0 ? 'Tous les thèmes' : `Thème ${t}`}
              </button>
            ))}
          </div>
          <div className="space-y-3 border-l-2 border-border pl-5">
            {filteredHistoire.map((ev) => (
              <div
                key={ev.id}
                className="relative rounded-xl border border-border bg-surface p-4 shadow-xs"
              >
                <span className="absolute -left-[27px] top-5 h-2.5 w-2.5 rounded-full bg-accent-histoire" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded bg-subtle px-2 py-0.5 font-mono font-semibold text-ink">
                    {ev.dateLabel}
                  </span>
                  <span className="text-ink-muted">Thème {ev.themeNumber}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-ink">{ev.title}</h3>
                <p className="mt-1 text-xs text-ink-secondary">{ev.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Simulateur Note du Bac */}
      {activeTab === 'bac' && (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-ink">Coefficients officiels du Bac</h2>
              <div className="flex gap-1.5">
                {([2026, 2027] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setBacSession(yr)}
                    className={`rounded-lg border px-3 py-1 text-xs font-medium ${
                      bacSession === yr
                        ? 'border-ink bg-ink text-canvas'
                        : 'border-border bg-subtle text-ink-secondary'
                    }`}
                  >
                    Session {yr}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {bacGrid.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-subtle/40 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-medium text-ink">
                      {row.label}{' '}
                      <span className="font-mono text-ink-muted">(coeff. {row.coeff})</span>
                    </p>
                    <p className="text-[11px] text-ink-muted">{row.detail}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      max={20}
                      step={0.5}
                      value={grades[row.id] ?? 10}
                      onChange={(e) =>
                        setGrades((prev) => ({
                          ...prev,
                          [row.id]: Math.min(20, Math.max(0, Number(e.target.value) || 0)),
                        }))
                      }
                      className="w-20 rounded-lg border border-border bg-surface px-2.5 py-1 text-right font-mono text-sm text-ink"
                    />
                    <span className="text-ink-muted">/ 20</span>
                  </div>
                </div>
              ))}

              {/* Option facultative */}
              <div className="rounded-xl border border-dashed border-border p-3.5 text-xs">
                <label className="flex items-center gap-2 font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={optionEnabled}
                    onChange={(e) => setOptionEnabled(e.target.checked)}
                  />
                  <span>Ajouter une option facultative (Maths Expertes, Latin, LV3…)</span>
                </label>
                {optionEnabled && (
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <select
                      value={optionCoeff}
                      onChange={(e) => setOptionCoeff(Number(e.target.value) as 2 | 4)}
                      className="rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs"
                    >
                      <option value={2}>Coeff. 2 (Terminale)</option>
                      <option value={4}>Coeff. 4 (1re + Tle)</option>
                    </select>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      step={0.5}
                      value={optionGrade}
                      onChange={(e) => setOptionGrade(Math.min(20, Math.max(0, Number(e.target.value) || 0)))}
                      className="w-20 rounded-lg border border-border bg-surface px-2.5 py-1 text-right font-mono text-sm"
                    />
                    <span>/ 20</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live result card */}
          <aside className="h-fit rounded-2xl border border-border bg-surface p-6 shadow-xs lg:sticky lg:top-20">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Résultat simulé ({bacSession})
            </p>
            <p className="mt-2 font-mono text-4xl font-semibold text-ink">
              {bacSim.average20.toFixed(2)}
              <span className="text-lg text-ink-muted"> / 20</span>
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              {bacSim.totalPoints} / {bacSim.maxPoints} pts (total coeff. {bacSim.totalCoeffs})
            </p>
            <div className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs">
              <p className="flex justify-between">
                <span className="text-ink-muted">Décision</span>
                <strong className="text-ink">{bacSim.status}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-ink-muted">Mention</span>
                <strong className="text-ink">{bacSim.mention}</strong>
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
