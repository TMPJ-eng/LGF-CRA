import React from 'react';

import { ControleClient } from '@/components/controle/ControleClient';
import { getAllExercisePoolsForControle, getAllQuizPoolsForControle } from '@/lib/content';

export default async function ControlePage() {
  const [quizPools, exercisePools] = await Promise.all([
    getAllQuizPoolsForControle(),
    getAllExercisePoolsForControle(),
  ]);
  return <ControleClient quizPools={quizPools} exercisePools={exercisePools} />;
}
