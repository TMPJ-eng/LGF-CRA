'use client';

import { Pause, Play, RotateCcw, Timer, Volume2, VolumeX, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

import { usePomodoro } from '@/components/providers/PomodoroProvider';

const FOCUS_PRESETS: readonly (15 | 25 | 45)[] = [15, 25, 45];

export function PomodoroPopover() {
  const {
    mode,
    focusMinutes,
    isRunning,
    soundEnabled,
    toastMessage,
    formattedTime,
    completedSessions,
    toggleRun,
    reset,
    switchMode,
    setFocusDuration,
    toggleSound,
    dismissToast,
  } = usePomodoro();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [open]);

  return (
    <>
      <div ref={containerRef} className="relative">
        <button
          type="button"
          data-testid="pomodoro-widget"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={`Minuteur Pomodoro (${formattedTime})`}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-math"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isRunning
                ? mode === 'focus'
                  ? 'animate-pulse bg-emerald-500'
                  : 'animate-pulse bg-amber-500'
                : 'bg-ink-muted/50'
            }`}
          />
          <Timer className="h-3.5 w-3.5 text-ink-secondary" />
          <span className="font-mono tabular-nums text-xs">{formattedTime}</span>
        </button>

        {open && (
          <div
            data-testid="pomodoro-popover"
            role="dialog"
            aria-label="Contrôle du minuteur Pomodoro"
            className="absolute right-0 top-11 z-50 w-72 rounded-xl border border-border bg-surface p-4 shadow-lg"
            style={{ boxShadow: 'var(--shadow-popover)' }}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Pomodoro
              </span>
              <span className="rounded-full bg-subtle px-2 py-0.5 text-[11px] font-medium text-ink-secondary">
                {completedSessions} session{completedSessions > 1 ? 's' : ''}
              </span>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-lg bg-subtle p-1">
              <button
                type="button"
                onClick={() => switchMode('focus')}
                className={`rounded-md py-1 text-xs font-medium transition-colors ${
                  mode === 'focus'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                Focus
              </button>
              <button
                type="button"
                onClick={() => switchMode('break')}
                className={`rounded-md py-1 text-xs font-medium transition-colors ${
                  mode === 'break'
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                Pause (5 min)
              </button>
            </div>

            <div className="mb-3 text-center">
              <div className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-ink">
                {formattedTime}
              </div>
            </div>

            <div className="mb-3 flex items-center justify-center gap-2">
              <button
                type="button"
                data-testid="pomodoro-toggle-run"
                onClick={toggleRun}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-ink px-3 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
              >
                {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {isRunning ? 'Pause' : 'Démarrer'}
              </button>
              <button
                type="button"
                data-testid="pomodoro-reset"
                onClick={reset}
                aria-label="Réinitialiser le minuteur"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-subtle px-2.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mb-3 flex items-center justify-between gap-1.5">
              {FOCUS_PRESETS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setFocusDuration(mins)}
                  className={`flex-1 rounded-md border py-1 text-[11px] font-medium transition-colors ${
                    focusMinutes === mins && mode === 'focus'
                      ? 'border-accent-math bg-subtle text-ink'
                      : 'border-border-subtle text-ink-secondary hover:bg-subtle'
                  }`}
                >
                  {mins} min
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="flex w-full items-center justify-between rounded-lg border border-border-subtle px-2.5 py-1.5 text-xs text-ink-secondary transition-colors hover:bg-subtle hover:text-ink"
            >
              <span>Son de fin de session</span>
              <span className="inline-flex items-center gap-1 font-medium text-ink">
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5" /> Activé
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" /> Coupé
                  </>
                )}
              </span>
            </button>
          </div>
        )}
      </div>

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-ink shadow-lg"
          style={{ boxShadow: 'var(--shadow-popover)' }}
        >
          <Timer className="h-4 w-4 text-accent-math" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Fermer la notification"
            className="rounded-md p-1 text-ink-muted hover:bg-subtle hover:text-ink"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </>
  );
}
