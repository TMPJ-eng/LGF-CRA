'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { useStorage } from '@/components/providers/StorageProvider';

export type PomodoroMode = 'focus' | 'break';

export interface PomodoroContextValue {
  mode: PomodoroMode;
  focusMinutes: number;
  breakMinutes: number;
  secondsLeft: number;
  isRunning: boolean;
  soundEnabled: boolean;
  toastMessage: string | null;
  formattedTime: string;
  completedSessions: number;
  toggleRun: () => void;
  reset: () => void;
  switchMode: (nextMode: PomodoroMode) => void;
  setFocusDuration: (mins: 15 | 25 | 45) => void;
  toggleSound: () => void;
  dismissToast: () => void;
}

const PomodoroContext = createContext<PomodoroContextValue | null>(null);

function playSoftChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.16);
      gain.gain.setValueAtTime(0.001, now + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.16 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.16 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.16);
      osc.stop(now + idx * 0.16 + 0.4);
    });
  } catch {
    // Audio playback may be blocked prior to user gesture
  }
}

export function PomodoroProvider({ children }: { children: React.ReactNode }) {
  const { state, incrementPomodoroSessions, updatePomodoroPrefs } = useStorage();
  const focusMinutes = state.pomodoro.focusMinutes;
  const breakMinutes = state.pomodoro.breakMinutes;

  const [mode, setMode] = useState<PomodoroMode>('focus');
  const [customSecondsLeft, setCustomSecondsLeft] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const secondsLeft =
    customSecondsLeft !== null
      ? customSecondsLeft
      : (mode === 'focus' ? focusMinutes : breakMinutes) * 60;

  const endTimestampRef = useRef<number | null>(null);
  const modeRef = useRef<PomodoroMode>(mode);
  const soundRef = useRef<boolean>(soundEnabled);

  useEffect(() => {
    modeRef.current = mode;
    soundRef.current = soundEnabled;
  }, [mode, soundEnabled]);

  useEffect(() => {
    if (!isRunning) {
      endTimestampRef.current = null;
      return;
    }

    if (endTimestampRef.current === null) {
      const defaultSeconds = (mode === 'focus' ? focusMinutes : breakMinutes) * 60;
      endTimestampRef.current = Date.now() + defaultSeconds * 1000;
    }

    const timerId = window.setInterval(() => {
      if (endTimestampRef.current === null) return;
      const remaining = Math.max(0, Math.ceil((endTimestampRef.current - Date.now()) / 1000));
      setCustomSecondsLeft(remaining);

      if (remaining <= 0) {
        window.clearInterval(timerId);
        endTimestampRef.current = null;
        setIsRunning(false);

        if (soundRef.current) {
          playSoftChime();
        }

        if (modeRef.current === 'focus') {
          incrementPomodoroSessions();
          setMode('break');
          setCustomSecondsLeft(null);
          setToastMessage('Session Focus terminée — Pause prête.');
        } else {
          setMode('focus');
          setCustomSecondsLeft(null);
          setToastMessage('Pause terminée — Prêt pour reprendre.');
        }
      }
    }, 250);

    return () => window.clearInterval(timerId);
  }, [isRunning, mode, focusMinutes, breakMinutes, incrementPomodoroSessions]);

  const toggleRun = useCallback(() => {
    if (!isRunning) {
      endTimestampRef.current = Date.now() + secondsLeft * 1000;
      setCustomSecondsLeft(secondsLeft);
      setIsRunning(true);
    } else {
      if (endTimestampRef.current !== null) {
        const remaining = Math.max(0, Math.ceil((endTimestampRef.current - Date.now()) / 1000));
        setCustomSecondsLeft(remaining);
      }
      endTimestampRef.current = null;
      setIsRunning(false);
    }
  }, [isRunning, secondsLeft]);

  const reset = useCallback(() => {
    endTimestampRef.current = null;
    setIsRunning(false);
    setCustomSecondsLeft(null);
  }, []);

  const switchMode = useCallback((nextMode: PomodoroMode) => {
    endTimestampRef.current = null;
    setIsRunning(false);
    setMode(nextMode);
    setCustomSecondsLeft(null);
  }, []);

  const setFocusDuration = useCallback(
    (mins: 15 | 25 | 45) => {
      updatePomodoroPrefs(mins, breakMinutes);
      endTimestampRef.current = null;
      setIsRunning(false);
      setMode('focus');
      setCustomSecondsLeft(null);
    },
    [breakMinutes, updatePomodoroPrefs]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const formattedTime = useMemo(() => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsLeft]);

  const value = useMemo<PomodoroContextValue>(
    () => ({
      mode,
      focusMinutes,
      breakMinutes,
      secondsLeft,
      isRunning,
      soundEnabled,
      toastMessage,
      formattedTime,
      completedSessions: state.pomodoro.completedSessions,
      toggleRun,
      reset,
      switchMode,
      setFocusDuration,
      toggleSound,
      dismissToast,
    }),
    [
      mode,
      focusMinutes,
      breakMinutes,
      secondsLeft,
      isRunning,
      soundEnabled,
      toastMessage,
      formattedTime,
      state.pomodoro.completedSessions,
      toggleRun,
      reset,
      switchMode,
      setFocusDuration,
      toggleSound,
      dismissToast,
    ]
  );

  return <PomodoroContext.Provider value={value}>{children}</PomodoroContext.Provider>;
}

export function usePomodoro(): PomodoroContextValue {
  const ctx = useContext(PomodoroContext);
  if (!ctx) {
    throw new Error('usePomodoro must be used inside <PomodoroProvider>');
  }
  return ctx;
}
