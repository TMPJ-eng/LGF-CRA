import React from 'react';

import { ControleClient } from '@/components/controle/ControleClient';
import { getAllQuizPoolsForControle } from '@/lib/content';

export default async function ControlePage() {
  const pools = await getAllQuizPoolsForControle();
  return <ControleClient pools={pools} />;
}
