#!/usr/bin/env node
// Completeness and consistency check for the resource pages.
// Runs before every build (npm "prebuild") and in CI. Exits non-zero on any error.
//
// - Every resource in data/fhir-r4-resources.json has exactly one page, and no page names
//   a resource outside that list.
// - Front-matter fields hold valid values, and the verdict agrees with the test results.
// - Each page has the sections its verdict requires.
// - openEHR and Split pages suggest archetypes (or explain why none fits), each known to data/ckm-archetypes.json.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const listPath = join(root, 'data', 'fhir-r4-resources.json');
const pagesDir = join(root, 'src', 'content', 'r4', 'resources');

// Keep in step with src/lib/verdicts.ts
const VERDICTS = ['openehr', 'fhir', 'split', 'not-applicable'];
const STATUSES = ['draft', 'reviewed'];
const BASES = ['test', 'definition-rule', 'not-applicable'];
const TEST_ANSWERS = ['yes', 'no', 'partial'];
const SPLIT_KINDS = ['element', 'use'];
const ALLOWED_KEYS = [
  'name', 'verdict', 'status', 'basis', 'test', 'split', 'summary', 'last_reviewed', 'no_openehr_references', 'archetypes', 'archetypes_note',
];
const ARCHETYPE_ID = /^openEHR-EHR-[A-Z_]+\.[\w-]+\.v\d+$/;
const ckm = JSON.parse(readFileSync(join(root, 'data', 'ckm-archetypes.json'), 'utf8')).archetypes;

const errors = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);

// --- The frozen list -------------------------------------------------------
const list = JSON.parse(readFileSync(listPath, 'utf8'));
const names = list.resources.map((r) => r.name);
if (names.length !== list.count) err('fhir-r4-resources.json', `count is ${list.count} but ${names.length} resources are listed`);
const dupes = names.filter((n, i) => names.indexOf(n) !== i);
if (dupes.length) err('fhir-r4-resources.json', `duplicate resources: ${dupes.join(', ')}`);
const expected = new Map(names.map((n) => [`${n.toLowerCase()}.md`, n]));

// --- The pages -------------------------------------------------------------
const files = readdirSync(pagesDir).filter((f) => f.endsWith('.md'));
const pages = [];

for (const file of files) {
  const expectedName = expected.get(file);
  if (!expectedName) {
    err(file, 'not a FHIR R4 resource in data/fhir-r4-resources.json (typo, or an R5-only resource?)');
    continue;
  }
  const text = readFileSync(join(pagesDir, file), 'utf8').replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) {
    err(file, 'missing front-matter');
    continue;
  }
  let fm;
  try {
    fm = parseYaml(m[1]) ?? {};
  } catch (e) {
    err(file, `front-matter is not valid YAML: ${e.message}`);
    continue;
  }
  const body = m[2];
  pages.push({ file, fm });

  for (const key of Object.keys(fm)) if (!ALLOWED_KEYS.includes(key)) err(file, `unknown field "${key}"`);
  if (fm.name !== expectedName) err(file, `name should be "${expectedName}", found "${fm.name}"`);
  if (!VERDICTS.includes(fm.verdict)) err(file, `verdict must be one of ${VERDICTS.join(' | ')}, found "${fm.verdict}"`);
  if (!STATUSES.includes(fm.status)) err(file, `status must be one of ${STATUSES.join(' | ')}, found "${fm.status}"`);
  if (!BASES.includes(fm.basis)) err(file, `basis must be one of ${BASES.join(' | ')}, found "${fm.basis}"`);
  if (typeof fm.summary !== 'string' || !fm.summary.trim()) err(file, 'summary is required');
  if (fm.no_openehr_references !== undefined && (typeof fm.no_openehr_references !== 'string' || !fm.no_openehr_references.trim())) {
    err(file, 'no_openehr_references must give the reason its references never point at openEHR data');
  }
  if (fm.status === 'reviewed' && !fm.last_reviewed) err(file, 'a reviewed page needs last_reviewed');

  // Suggested archetypes.
  if (fm.archetypes !== undefined) {
    if (!Array.isArray(fm.archetypes) || !fm.archetypes.length) err(file, 'archetypes must be a non-empty list of archetype ids');
    else
      for (const id of fm.archetypes) {
        if (!ARCHETYPE_ID.test(id)) err(file, `"${id}" is not an archetype id like openEHR-EHR-OBSERVATION.blood_pressure.v2`);
        else if (!ckm[id]) err(file, `${id} is not in data/ckm-archetypes.json: run npm run fetch:ckm`);
      }
  }
  if (fm.archetypes_note !== undefined && (typeof fm.archetypes_note !== 'string' || !fm.archetypes_note.trim())) {
    err(file, 'archetypes_note must be text');
  }
  if (['openehr', 'split'].includes(fm.verdict) && !fm.archetypes && !fm.archetypes_note) {
    err(file, 'an openEHR or Split page needs archetypes, or archetypes_note saying why none fits');
  }
  if (!['openehr', 'split'].includes(fm.verdict) && (fm.archetypes || fm.archetypes_note)) {
    err(file, 'archetypes are only shown for openEHR and Split verdicts');
  }

  const t = fm.test ?? {};
  const answers = ['patient', 'record', 'meaning'].map((k) => t[k]);
  for (const [k, v] of Object.entries({ patient: t.patient, record: t.record, meaning: t.meaning })) {
    if (!TEST_ANSWERS.includes(v)) err(file, `test.${k} must be one of ${TEST_ANSWERS.join(' | ')}, found "${v}"`);
  }

  // Verdict, basis and test results must agree.
  const allYes = answers.every((a) => a === 'yes');
  const anyNo = answers.some((a) => a === 'no');
  if (fm.verdict === 'split') {
    if (!SPLIT_KINDS.includes(fm.split)) err(file, `a Split verdict needs split: ${SPLIT_KINDS.join(' | ')}`);
    if (fm.basis !== 'test') err(file, 'a Split verdict should have basis: test');
  } else if (fm.split !== undefined) {
    err(file, 'split is only allowed when verdict is split');
  }
  if ((fm.verdict === 'not-applicable') !== (fm.basis === 'not-applicable')) {
    err(file, 'verdict not-applicable and basis not-applicable go together');
  }
  if (fm.basis === 'test' && fm.verdict === 'openehr' && !allYes) err(file, 'an openEHR verdict by the test needs all three criteria = yes');
  if (fm.basis === 'test' && fm.verdict === 'fhir' && !anyNo) err(file, 'a FHIR verdict by the test needs at least one criterion = no');
  if (fm.basis === 'definition-rule' && !['openehr', 'fhir'].includes(fm.verdict)) err(file, 'the definition rule gives openehr or fhir');

  // Required sections.
  const has = (heading) => new RegExp(`^## ${heading}\\s*$`, 'm').test(body);
  if (!has('Rationale')) err(file, 'missing "## Rationale" section');
  if (['openehr', 'split'].includes(fm.verdict) && !has('openEHR equivalent')) err(file, 'missing "## openEHR equivalent" section');
  if (fm.verdict === 'split' && SPLIT_KINDS.includes(fm.split) && !has(`Split by ${fm.split}`)) {
    err(file, `missing "## Split by ${fm.split}" section`);
  }
}

for (const [file, name] of expected) {
  if (!files.includes(file)) err(file, `no page for FHIR resource ${name}`);
}

// --- Reference data used for FHIR->openEHR references tags -----------------
const refs = JSON.parse(readFileSync(join(root, 'data', 'fhir-r4-references.json'), 'utf8')).resources;
for (const n of names) if (!(n in refs)) err('fhir-r4-references.json', `no reference data for ${n}`);
for (const n of Object.keys(refs)) if (!names.includes(n)) err('fhir-r4-references.json', `${n} is not in the resource list`);

// --- Structure data used for the Model treeviews -----------------------------
const structs = JSON.parse(readFileSync(join(root, 'data', 'fhir-r4-structures.json'), 'utf8')).resources;
for (const n of names) if (!structs[n]?.elements?.length) err('fhir-r4-structures.json', `no structure for ${n}`);
for (const n of Object.keys(structs)) if (!names.includes(n)) err('fhir-r4-structures.json', `${n} is not in the resource list`);

// --- Report ----------------------------------------------------------------
const count = (pred) => pages.filter(pred).length;
console.log(`FHIR R4 ${list.fhirVersion}: ${names.length} resources, ${pages.length} pages`);
console.log(
  '  ' +
    VERDICTS.map((v) => `${v} ${count((p) => p.fm.verdict === v)}`).join(' · ') +
    ` | draft ${count((p) => p.fm.status === 'draft')} · reviewed ${count((p) => p.fm.status === 'reviewed')}`,
);

if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('✓ resource pages complete and consistent');
