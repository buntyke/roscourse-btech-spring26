// Makes a PDF of every lecture deck: static/slides/pdf/L<NN>.pdf (one slide per page, 16:9).
// Uses headless Chrome/Chromium, so no extra npm packages are needed.
//   npm run pdf            -> all decks
//   npm run pdf -- L01     -> one deck
// Set CHROME=/path/to/chrome if it is not found automatically.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const slides = join(here, '..', 'static', 'slides');
const out = join(slides, 'pdf');
const candidates = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) { console.error('Chrome or Chromium not found. Set the CHROME environment variable.'); process.exit(1); }

mkdirSync(out, { recursive: true });
const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const decks = readdirSync(slides).filter((f) => /^L\d{2}\.html$/.test(f)).filter((f) => !only.length || only.includes(f.replace('.html', '')));
if (!decks.length) { console.error('No decks found in static/slides/. Run npm run sync first.'); process.exit(1); }

let failed = 0;
for (const f of decks) {
  const id = f.replace('.html', '');
  // ?all shows every build step on every slide; the deck's print CSS sets 1280x720 pages.
  const url = pathToFileURL(join(slides, f)).href + '?all';
  const pdf = join(out, `${id}.pdf`);
  const r = spawnSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--hide-scrollbars',
    '--virtual-time-budget=8000', `--print-to-pdf=${pdf}`, url
  ], { stdio: 'pipe' });
  if (r.status === 0 && existsSync(pdf)) console.log('wrote', `static/slides/pdf/${id}.pdf`);
  else { failed += 1; console.error('failed', id, String(r.stderr).slice(0, 300)); }
}
process.exit(failed ? 1 : 0);
