#!/usr/bin/env node
// Link check over the built site in dist/.
//
//   node scripts/check-links.mjs             internal links and #anchors (runs after every build; fails on any break)
//   node scripts/check-links.mjs --external  also every external link (weekly workflow, or on demand)
//
// External sites can be slow or block automated requests, so the external check never runs in the deploy build.
// A 401/403/429 answer is reported as a warning (the site refused the robot, not necessarily a dead link);
// a 404, 410, 5xx or network failure, after one retry, is an error.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const external = process.argv.includes('--external');
const base = '/' + (process.env.BASE_PATH || '/').replace(/^\/|\/$/g, '');
const basePrefix = base === '/' ? '/' : base + '/';

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* htmlFiles(p);
    else if (name.endsWith('.html')) yield p;
  }
}

const unesc = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// Page URL path (as served) for a file in dist/, e.g. dist/r4/index.html -> /r4/
const pagePath = (file) => {
  const rel = relative(dist, file).split(sep).join('/');
  return basePrefix + rel.replace(/(^|\/)index\.html$/, '$1');
};

// Read every page once: its ids (anchor targets) and its links.
const pages = new Map(); // path -> { file, ids, links }
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((m) => m[1]));
  // Links people follow: <a href> and <link rel=canonical> are checked; asset references (src) too.
  const links = [...html.matchAll(/<(?:a|link|img|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)].map((m) => unesc(m[1]));
  pages.set(pagePath(file), { file, ids, links });
}

const errors = [];
const warnings = [];
const externalUrls = new Map(); // url -> first page that links it
let internalCount = 0;

const siteOrigins = new Set(['http://localhost:4321']);
if (process.env.SITE_URL) siteOrigins.add(new URL(process.env.SITE_URL).origin);

for (const [from, { links }] of pages) {
  for (const link of links) {
    if (/^(mailto:|tel:|javascript:|data:)/i.test(link)) continue;
    const url = new URL(link, `http://localhost:4321${from}`);
    if (!siteOrigins.has(url.origin)) {
      if (/^https?:$/.test(url.protocol) && !externalUrls.has(url.href)) externalUrls.set(url.href, from);
      continue;
    }
    // A canonical or og:url on this site points at the page itself: nothing to check beyond the page.
    internalCount++;
    let path = decodeURI(url.pathname);
    if (!path.startsWith(basePrefix) && path + '/' !== basePrefix) {
      errors.push(`${from}: ${link} is outside the site's base path ${basePrefix}`);
      continue;
    }
    // Files (verdicts.json, images, favicons) just need to exist.
    const rel = path.slice(basePrefix.length);
    if (/\.[a-z0-9]+$/i.test(rel) && !rel.endsWith('.html')) {
      if (!existsSync(join(dist, ...rel.split('/')))) errors.push(`${from}: ${link} (no such file)`);
      continue;
    }
    if (!path.endsWith('/') && !path.endsWith('.html')) path += '/';
    const target = pages.get(path);
    if (!target) {
      errors.push(`${from}: ${link} (no such page)`);
      continue;
    }
    if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (id && !target.ids.has(id)) errors.push(`${from}: ${link} (no #${id} on ${path})`);
    }
  }
}

// --- External links ----------------------------------------------------------------------------
async function probe(url) {
  const attempt = async (method) => {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      signal: AbortSignal.timeout(20000),
      headers: { 'User-Agent': 'openehr-fhir-link-check (+https://github.com/clarotech/openEHR-FHIR)', Accept: '*/*' },
    });
    return res.status;
  };
  let status;
  for (let i = 0; i < 2; i++) {
    try {
      status = await attempt('HEAD');
      if (status === 405 || status === 501 || status >= 400) status = await attempt('GET');
      if (status < 500) return status;
    } catch (e) {
      status = e.name === 'TimeoutError' ? 'timeout' : e.cause?.code || e.message;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  return status;
}

if (external) {
  // GitHub issue-form links need a signed-in browser; they are checked by the internal reference to the repo.
  const urls = [...externalUrls.keys()].filter((u) => !/github\.com\/.*\/issues\/new/.test(u));
  console.log(`Checking ${urls.length} external links…`);
  let next = 0;
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        const status = await probe(url);
        const where = externalUrls.get(url);
        if (typeof status === 'number' && status < 400) continue;
        if ([401, 403, 429].includes(status)) warnings.push(`${status} ${url} (from ${where}): refused the link checker`);
        else errors.push(`${status} ${url} (from ${where})`);
      }
    }),
  );
}

// --- Report --------------------------------------------------------------------------------------
console.log(
  `Links: ${internalCount} internal across ${pages.size} pages` +
    (external ? `, ${externalUrls.size} external` : ` (${externalUrls.size} external not checked: use --external)`),
);
for (const w of warnings) console.warn(`  ! ${w}`);
if (errors.length) {
  console.error(`\n${errors.length} broken link(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('✓ no broken links');
