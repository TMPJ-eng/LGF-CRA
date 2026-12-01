'use client';

import dynamic from 'next/dynamic';
import React from 'react';

import type { MathFieldInputProps } from '@/components/exercises/MathFieldInputInner';

const MathFieldInputDynamic = dynamic<MathFieldInputProps>(
  () => import('@/components/exercises/MathFieldInputInner'),
  {
    ssr: false,
    loading: () => (
      <div className="h-12 w-full animate-pulse rounded-xl border border-border bg-subtle" />
    ),
  }
);

export function MathFieldInput(props: MathFieldInputProps) {
  return <MathFieldInputDynamic {...props} />;
}

export type { MathFieldInputProps };
