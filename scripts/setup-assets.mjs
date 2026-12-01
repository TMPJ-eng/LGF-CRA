import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const candidates = [
  path.resolve(projectRoot, 'node_modules/mathlive/fonts'),
  path.resolve(projectRoot, 'node_modules/mathlive/dist/fonts'),
];
const srcDir = candidates.find((dir) => fs.existsSync(dir));
const destDir = path.resolve(projectRoot, 'public/mathlive/fonts');

if (!srcDir) {
  console.warn(
    `[setup-assets] MathLive fonts directory not found in ${candidates.join(' or ')} — skipping.`
  );
  process.exit(0);
}

fs.rmSync(destDir, { recursive: true, force: true });
fs.mkdirSync(destDir, { recursive: true });
fs.cpSync(srcDir, destDir, { recursive: true });

function countFiles(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      total += countFiles(path.join(dir, entry.name));
    } else if (entry.isFile()) {
      total += 1;
    }
  }
  return total;
}

const count = countFiles(destDir);
console.log(
  `[setup-assets] Copied ${count} MathLive font files from ${path.relative(projectRoot, srcDir)} to public/mathlive/fonts.`
);
