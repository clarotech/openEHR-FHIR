#!/usr/bin/env node
// Refreshes data/ckm-archetypes.json: the name, CKM status and citeable id of every archetype that a resource
// page suggests (front-matter field `archetypes`). Run it after adding or changing suggestions:
//
//   npm run fetch:ckm
//
// The build reads only the saved file, so it never depends on the CKM being reachable.
// Source: the openEHR Clinical Knowledge Manager REST API (https://ckm.openehr.org/ckm/rest/v1/archetypes).

import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = join(root, 'src', 'content', 'r4', 'resources');
const outPath = join(root, 'data', 'ckm-archetypes.json');
const API = 'https://ckm.openehr.org/ckm/rest/v1/archetypes?size=5000';

// Archetype ids suggested by the resource pages.
const wanted = new Set();
for (const file of readdirSync(pagesDir).filter((f) => f.endsWith('.md'))) {
  const text = readFileSync(join(pagesDir, file), 'utf8').replace(/\r\n/g, '\n');
  const fm = parseYaml(text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') ?? {};
  for (const id of fm.archetypes ?? []) wanted.add(id);
}

const res = await fetch(API, { headers: { Accept: 'application/json' } });
if (!res.ok) throw new Error(`CKM returned ${res.status} ${res.statusText}`);
const all = await res.json();
const byId = new Map(all.map((a) => [a.resourceMainId, a]));

// Highest version of each archetype in the CKM, to flag suggestions that have been superseded.
const latest = new Map();
for (const id of byId.keys()) {
  const m = id.match(/^(.*)\.v(\d+)$/);
  if (m) latest.set(m[1], Math.max(latest.get(m[1]) ?? 0, Number(m[2])));
}

const archetypes = {};
const problems = [];
for (const id of [...wanted].sort()) {
  const a = byId.get(id);
  if (!a) {
    problems.push(`${id}: not found in the CKM`);
    continue;
  }
  archetypes[id] = { name: a.resourceMainDisplayName, status: a.status, cid: a.cid };
  const [, base, v] = id.match(/^(.*)\.v(\d+)$/);
  if (latest.get(base) > Number(v)) problems.push(`${id}: the CKM has a newer version, v${latest.get(base)}`);
}

writeFileSync(outPath, JSON.stringify({ source: API, fetched: new Date().toISOString().slice(0, 10), archetypes }, null, 2) + '\n');
console.log(`Saved ${Object.keys(archetypes).length} of ${wanted.size} suggested archetypes to data/ckm-archetypes.json`);
for (const p of problems) console.warn(`  ! ${p}`);
