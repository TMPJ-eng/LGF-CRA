'use client';

import { Keyboard } from 'lucide-react';
import type { MathfieldElement, VirtualKeyboardLayout } from 'mathlive';
import React, { useCallback, useEffect, useRef, useState } from 'react';

import type { KeyboardPreset } from '@/types/content';

export interface MathFieldInputProps {
  value: string;
  onChange: (latex: string) => void;
  onSubmit?: () => void;
  preset?: KeyboardPreset;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

const PRESET_LAYOUTS: Record<KeyboardPreset, VirtualKeyboardLayout[]> = {
  maths: [
    {
      label: 'Maths',
      rows: [
        [
          { latex: '\\frac{#@}{#?}', label: 'a/b' },
          { latex: '^{#?}', label: 'xⁿ' },
          { latex: '\\sqrt{#0}', label: '√' },
          { latex: 'e^{#?}', label: 'eˣ' },
          { latex: '\\ln(#0)', label: 'ln' },
          { latex: '\\lim_{x \\to #?}', label: 'lim' },
          { latex: '\\infty', label: '∞' },
          { latex: '\\pi', label: 'π' },
        ],
        [
          '7',
          '8',
          '9',
          '(',
          ')',
          '[',
          ']',
          { latex: '\\le', label: '≤' },
          { latex: '\\ge', label: '≥' },
        ],
        [
          '4',
          '5',
          '6',
          '+',
          '-',
          { latex: '\\times', label: '×' },
          ';',
          ',',
          { latex: '\\in', label: '∈' },
        ],
        [
          '1',
          '2',
          '3',
          '0',
          'x',
          'n',
          { latex: '\\cup', label: '∪' },
          { latex: '\\cap', label: '∩' },
          { command: ['performWithFeedback', 'deleteBackward'], label: '⌫', class: 'action' },
        ],
      ],
    },
  ],
  physique: [
    {
      label: 'Physique',
      rows: [
        [
          { latex: '\\frac{#@}{#?}', label: 'a/b' },
          { latex: '\\times 10^{#?}', label: '×10ⁿ' },
          { latex: '^{#?}', label: 'xⁿ' },
          { latex: '_{#?}', label: 'xₙ' },
          { latex: '\\sqrt{#0}', label: '√' },
          { latex: '\\Delta', label: 'Δ' },
          { latex: '\\lambda', label: 'λ' },
          { latex: '\\theta', label: 'θ' },
        ],
        [
          '7',
          '8',
          '9',
          '(',
          ')',
          { latex: '\\alpha', label: 'α' },
          { latex: '\\omega', label: 'ω' },
          { latex: '\\mu', label: 'μ' },
        ],
        [
          '4',
          '5',
          '6',
          '+',
          '-',
          { latex: '\\cdot', label: '·' },
          '=',
          { latex: '\\pi', label: 'π' },
        ],
        [
          '1',
          '2',
          '3',
          '0',
          ',',
          '.',
          { command: ['performWithFeedback', 'deleteBackward'], label: '⌫', class: 'action' },
        ],
      ],
    },
  ],
  proba: [
    {
      label: 'Probas',
      rows: [
        [
          { latex: '\\frac{#@}{#?}', label: 'a/b' },
          { latex: '\\binom{#?}{#?}', label: 'C(n,k)' },
          { latex: 'P_{#?}(#?)', label: 'P_A(B)' },
          { latex: '1-', label: '1−' },
          { latex: '\\le', label: '≤' },
          { latex: '\\ge', label: '≥' },
        ],
        ['7', '8', '9', '(', ')', { latex: '\\cap', label: '∩' }],
        ['4', '5', '6', '+', '-', { latex: '\\cup', label: '∪' }],
        [
          '1',
          '2',
          '3',
          '0',
          ',',
          'n',
          { command: ['performWithFeedback', 'deleteBackward'], label: '⌫', class: 'action' },
        ],
      ],
    },
  ],
  numeric: [
    {
      label: 'Pavé numérique',
      rows: [
        ['7', '8', '9', { latex: '\\frac{#@}{#?}', label: 'a/b' }, { latex: '\\sqrt{#0}', label: '√' }],
        ['4', '5', '6', { latex: '\\times 10^{#?}', label: '×10ⁿ' }, { latex: '\\pi', label: 'π' }],
        ['1', '2', '3', '-', '+'],
        [
          '0',
          ',',
          '(',
          ')',
          { command: ['performWithFeedback', 'deleteBackward'], label: '⌫', class: 'action' },
        ],
      ],
    },
  ],
};

export default function MathFieldInputInner({
  value,
  onChange,
  onSubmit,
  preset = 'maths',
  placeholder = '\\text{Saisir une réponse mathématique…}',
  readOnly = false,
  disabled = false,
  ariaLabel = 'Champ de saisie mathématique',
  className = '',
}: MathFieldInputProps) {
  const mfRef = useRef<MathfieldElement | null>(null);
  const onChangeRef = useRef(onChange);
  const onSubmitRef = useRef(onSubmit);
  const [ready, setReady] = useState(false);
  const [kbVisible, setKbVisible] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
    onSubmitRef.current = onSubmit;
  }, [onChange, onSubmit]);

  useEffect(() => {
    let mounted = true;
    import('mathlive').then((mathlive) => {
      if (!mounted) return;
      const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');
      mathlive.MathfieldElement.fontsDirectory = `${basePath}/mathlive/fonts`;
      mathlive.MathfieldElement.soundsDirectory = null;
      setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const applyPresetLayouts = useCallback(() => {
    if (typeof window === 'undefined' || !window.mathVirtualKeyboard) return;
    window.mathVirtualKeyboard.layouts = PRESET_LAYOUTS[preset];
  }, [preset]);

  useEffect(() => {
    const mf = mfRef.current;
    if (!mf || !ready) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    mf.mathVirtualKeyboardPolicy = isFinePointer ? 'manual' : 'auto';
    mf.smartFence = true;

    const handleInput = () => {
      onChangeRef.current(mf.value);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !event.shiftKey && !mf.readOnly) {
        event.preventDefault();
        onSubmitRef.current?.();
      }
    };

    const handleFocus = () => {
      applyPresetLayouts();
    };

    mf.addEventListener('input', handleInput);
    mf.addEventListener('keydown', handleKeyDown);
    mf.addEventListener('focus', handleFocus);

    const vk = window.mathVirtualKeyboard;
    const handleVkToggle = () => {
      setKbVisible(Boolean(vk?.visible));
    };
    vk?.addEventListener('virtual-keyboard-toggle', handleVkToggle);

    return () => {
      mf.removeEventListener('input', handleInput);
      mf.removeEventListener('keydown', handleKeyDown);
      mf.removeEventListener('focus', handleFocus);
      vk?.removeEventListener('virtual-keyboard-toggle', handleVkToggle);
    };
  }, [ready, applyPresetLayouts]);

  useEffect(() => {
    const mf = mfRef.current;
    if (!mf || !ready) return;
    if (mf.value !== value) {
      mf.setValue(value, { silenceNotifications: true });
    }
  }, [value, ready]);

  useEffect(() => {
    const mf = mfRef.current;
    if (!mf || !ready) return;
    const locked = Boolean(readOnly || disabled);
    mf.readOnly = locked;
    if (locked && typeof window !== 'undefined' && window.mathVirtualKeyboard?.visible) {
      window.mathVirtualKeyboard.hide();
    }
  }, [readOnly, disabled, ready]);

  const toggleVirtualKeyboard = () => {
    const mf = mfRef.current;
    if (!mf || readOnly || disabled || typeof window === 'undefined') return;
    const vk = window.mathVirtualKeyboard;
    if (!vk) return;
    applyPresetLayouts();
    mf.focus();
    if (vk.visible) {
      vk.hide();
      setKbVisible(false);
    } else {
      vk.show();
      setKbVisible(true);
    }
  };

  const effectiveKbVisible = kbVisible && !disabled && !readOnly;

  return (
    <div className={`flex flex-col gap-2 sm:flex-row sm:items-center ${className}`}>
      <div className="min-w-0 flex-1">
        <math-field
          ref={mfRef}
          aria-label={ariaLabel}
          aria-disabled={disabled ? 'true' : undefined}
          read-only={readOnly || disabled ? true : undefined}
          placeholder={placeholder}
        />
      </div>
      <button
        type="button"
        data-testid="math-keyboard-toggle"
        onClick={toggleVirtualKeyboard}
        disabled={disabled || readOnly}
        aria-pressed={effectiveKbVisible}
        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Keyboard className="h-3.5 w-3.5" />
        <span>Clavier maths</span>
      </button>
    </div>
  );
}
