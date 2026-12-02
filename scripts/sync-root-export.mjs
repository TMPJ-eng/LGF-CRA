import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'out');

const PROTECTED = new Set([
  '.git',
  '.gitignore',
  '.next',
  'content',
  'node_modules',
  'out',
  'public',
  'scripts',
  'src',
  'package.json',
  'package-lock.json',
  'next.config.ts',
  'tsconfig.json',
  'eslint.config.mjs',
  'postcss.config.mjs',
  'next-env.d.ts',
  'DECISIONS.md',
  'REPRISE.md',
  'annales_catalog.md',
]);

if (!fs.existsSync(outDir)) {
  console.error('[sync-root-export] Missing out/ directory. Run `next build` first.');
  process.exit(1);
}

const entries = fs.readdirSync(outDir).filter((name) => name !== '.DS_Store');

for (const name of entries) {
  if (PROTECTED.has(name)) {
    throw new Error(`[sync-root-export] Refusing to overwrite protected root path: ${name}`);
  }
  const srcPath = path.join(outDir, name);
  const destPath = path.join(rootDir, name);

  if (fs.existsSync(destPath)) {
    fs.rmSync(destPath, { recursive: true, force: true });
  }
  fs.cpSync(srcPath, destPath, { recursive: true });
}

// Ensure GitHub Pages / static hosts serve `_next/` assets without Jekyll filtering
fs.writeFileSync(path.join(rootDir, '.nojekyll'), '');

console.log(`[sync-root-export] Synced ${entries.length} entries from out/ to project root (index.html at root).`);
