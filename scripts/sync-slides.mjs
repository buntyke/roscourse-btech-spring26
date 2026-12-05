// Copies the lecture decks from the course workspace into static/slides/.
// Source: ../Lectures/261205_L<NN>*.html and the shared engine folder 261205_DeckEngine.
// Run `npm run sync` after you change a deck. On CI the copied files are already committed,
// so the script exits quietly when the source folder is missing (--if-present).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..', 'Lectures');
const out = join(here, '..', 'static', 'slides');
const optional = process.argv.includes('--if-present');

if (!existsSync(src)) {
  if (optional) process.exit(0);
  console.error('Source folder not found:', src);
  process.exit(1);
}
mkdirSync(out, { recursive: true });
const engineName = '261205_DeckEngine';
rmSync(join(out, 'deck'), { recursive: true, force: true });
cpSync(join(src, engineName), join(out, 'deck'), { recursive: true });

let n = 0;
for (const f of readdirSync(src)) {
  const m = f.match(/^\d{6}_L(\d{2})[A-Za-z0-9]*\.html$/);
  if (!m) continue;
  const html = readFileSync(join(src, f), 'utf8').replaceAll(`${engineName}/`, 'deck/');
  writeFileSync(join(out, `L${m[1]}.html`), html);
  n += 1;
}
console.log(`Synced ${n} lecture deck(s) to static/slides/`);
