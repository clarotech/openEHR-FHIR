---
name: Provenance
verdict: split
status: draft
basis: test
test:
  patient: partial
  record: partial
  meaning: partial
split: use
summary: "openEHR's built-in audit for openEHR data; FHIR Provenance for FHIR data."
last_reviewed: null
archetypes_note: "No archetype is needed: audit details and attestations are part of the openEHR reference model."
---

## Rationale

openEHR already records who changed what, when and why, for every change to the record, as part of its versioning model (contributions and audit details). Storing FHIR Provenance that points at openEHR content would duplicate that, and could contradict it. For operational data persisted in FHIR, Provenance is the natural tool.

## openEHR equivalent

openEHR's built-in versioning and audit. Every committed composition version carries its own audit details: committer, time, change type and description, and optional attestations. No separate template is needed.

## Split by use

| Provenance of… | Persist in |
|---|---|
| Data persisted in openEHR (compositions, EHR status) | **openEHR**: the platform's own version audit and attestations |
| Data persisted in FHIR (operational resources) | **FHIR**: Provenance resources |

## Edge cases

Do not persist Provenance resources whose target is openEHR content. If a FHIR API exposes openEHR data, any Provenance it returns should be derived from the openEHR audit, not stored separately.
