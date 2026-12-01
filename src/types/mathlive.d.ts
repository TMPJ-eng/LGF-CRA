import type React from 'react';
import type { MathfieldElement } from 'mathlive';

export interface MathFieldHTMLAttributes extends React.HTMLAttributes<MathfieldElement> {
  value?: string;
  'read-only'?: boolean;
  'math-virtual-keyboard-policy'?: 'auto' | 'manual' | 'sandboxed';
  placeholder?: string;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'math-field': React.DetailedHTMLProps<MathFieldHTMLAttributes, MathfieldElement>;
    }
  }
}
