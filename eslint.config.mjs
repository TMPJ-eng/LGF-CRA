import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      '.next/**',
      'out/**',
      '_next/**',
      '_not-found/**',
      '404/**',
      'a-revoir/**',
      'annales/**',
      'controle/**',
      'exos-de-tete/**',
      'matiere/**',
      'outils/**',
      'mathlive/**',
      'public/mathlive/**',
      'node_modules/**',
    ],
  },
];

export default eslintConfig;
