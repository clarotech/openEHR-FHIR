#!/usr/bin/env node
// Social preview images: after the build (npm "postbuild"), draws a 1200x630 PNG for every page in dist/,
// with the page's title and description on the site's colours. Base.astro points og:image at
// og/<page path>.png (og/index.png for the home page), so the two must agree on the file name.

import { readFileSync, readdirSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const W = 1200;
const H = 630;
const NAVY = '#1f3a5f';
const AMBER = '#e8a33d';
const FONT = "'Segoe UI', 'DejaVu Sans', 'Liberation Sans', Arial, Helvetica, sans-serif";

// Verdict pill colours on the navy background: [fill, text, label].
const VERDICT = {
  openehr: ['#4cc27a', '#0b2a16', 'Persist in openEHR'],
  fhir: ['#6aa8f0', '#0b2340', 'Persist in FHIR'],
  split: ['#e8a33d', '#2a1a00', 'Split: openEHR and FHIR'],
  'not-applicable': ['#c9d4e3', '#1f2a3a', 'Not applicable'],
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** Greedy word wrap by an approximate character budget; the last kept line gets an ellipsis if text is cut. */
function wrap(text, perLine, maxLines) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    if (line && (line + ' ' + w).length > perLine) {
      lines.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[\s,.;:]*\S*$/, '') + '…';
    return kept;
  }
  return lines;
}

function svgFor(title, description, host, verdict) {
  // Shrink the title for long names so it fits in three lines.
  const size = title.length > 60 ? 54 : title.length > 34 ? 62 : 72;
  // Character budgets allow for wider fallback fonts (DejaVu Sans on the Linux build runner).
  const titleLines = wrap(title, Math.floor(1060 / (size * 0.64)), 3);
  const descLines = description ? wrap(description, 54, 2) : [];
  const pill = VERDICT[verdict];
  const titleTop = pill ? 300 : 250;
  const lineH = size * 1.15;
  const descTop = titleTop + titleLines.length * lineH + 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${NAVY}"/>
  <rect y="${H - 14}" width="${W}" height="14" fill="${AMBER}"/>
  <g transform="translate(70 70) scale(2.25)">
    <path d="M10 16h12" stroke="${AMBER}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="9.5" cy="16" r="5.5" fill="#4cc27a"/>
    <circle cx="22.5" cy="16" r="5.5" fill="#6aa8f0"/>
  </g>
  <text x="150" y="117" font-family="${FONT}" font-size="34" font-weight="700" fill="#ffffff">openEHR &amp; FHIR: who persists what</text>
  ${pill ? `<rect x="70" y="170" rx="27" width="${pill[2].length * 18.5 + 56}" height="54" fill="${pill[0]}"/>
  <text x="98" y="207" font-family="${FONT}" font-size="30" font-weight="700" fill="${pill[1]}">${esc(pill[2])}</text>` : ''}
  ${titleLines
    .map((l, i) => `<text x="70" y="${titleTop + i * lineH}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="#ffffff">${esc(l)}</text>`)
    .join('\n  ')}
  ${descLines
    .map((l, i) => `<text x="70" y="${descTop + i * 42}" font-family="${FONT}" font-size="32" fill="#c9d4e3">${esc(l)}</text>`)
    .join('\n  ')}
  <text x="70" y="${H - 50}" font-family="${FONT}" font-size="26" fill="#9fb2cc">${esc(host)}</text>
</svg>`;
}

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (name === 'index.html') yield p;
  }
}

let count = 0;
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!image) continue;
  const title = unesc(html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? '');
  const description = unesc(html.match(/<meta property="og:description" content="([^"]*)"/)?.[1] ?? '');
  const verdict = html.match(/<meta name="preview-verdict" content="([^"]+)"/)?.[1];
  const url = new URL(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1] ?? image);
  const host = (url.host + url.pathname).replace(/\/$/, '');

  // The image's path under dist/ mirrors the page's path, from the og:image URL Base.astro wrote.
  const rel = relative(dist, dirname(file)).split(sep).filter(Boolean).join('/');
  const out = join(dist, 'og', `${rel || 'index'}.png`);
  mkdirSync(dirname(out), { recursive: true });
  await sharp(Buffer.from(svgFor(title, description, host, verdict))).png({ compressionLevel: 9 }).toFile(out);
  count++;
}
console.log(`✓ ${count} social preview images in dist/og/`);
