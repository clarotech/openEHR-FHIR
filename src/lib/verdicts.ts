// Shared vocabulary. scripts/check-resources.mjs keeps its own copy of these lists;
// keep the two in step.

export const VERDICTS = ['openehr', 'fhir', 'split', 'not-applicable'] as const;
export const STATUSES = ['draft', 'reviewed'] as const;
/** Why the verdict was reached: the three-part test, the definition rule, or not a persistence concern. */
export const BASES = ['test', 'definition-rule', 'not-applicable'] as const;
export const TEST_ANSWERS = ['yes', 'no', 'partial'] as const;
export const SPLIT_KINDS = ['element', 'use'] as const;

export type Verdict = (typeof VERDICTS)[number];
export type Status = (typeof STATUSES)[number];
export type Basis = (typeof BASES)[number];
export type TestAnswer = (typeof TEST_ANSWERS)[number];

export const VERDICT_LABEL: Record<Verdict, string> = {
  openehr: 'openEHR',
  fhir: 'FHIR',
  split: 'Split',
  'not-applicable': 'Not applicable',
};

export const VERDICT_MEANING: Record<Verdict, string> = {
  openehr: 'Persist in openEHR, using an openEHR template. Do not persist the FHIR resource.',
  fhir: 'Operational data. Persist as a FHIR resource.',
  split: 'The data divides between openEHR and FHIR, by element or by use.',
  'not-applicable': 'Not a persistence concern: transport, exchange or API mechanics.',
};

export const BASIS_LABEL: Record<Basis, string> = {
  test: 'Decision test',
  'definition-rule': 'Definition rule',
  'not-applicable': 'Not a persistence concern',
};

export const TEST_CRITERIA = [
  { key: 'patient', label: "About one identified patient's health or care" },
  { key: 'record', label: 'Belongs in the long-term medico-legal record' },
  { key: 'meaning', label: 'Clinically meaningful on its own, years later' },
] as const;

export const ANSWER_SYMBOL: Record<TestAnswer, string> = {
  yes: '✅',
  no: '❌',
  partial: '◐',
};
