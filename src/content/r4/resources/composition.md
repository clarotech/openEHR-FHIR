---
name: Composition
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A clinical document. openEHR compositions are the native equivalent."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.encounter.v1
  - openEHR-EHR-COMPOSITION.report.v1
  - openEHR-EHR-COMPOSITION.progress_note.v0
archetypes_note: "Any COMPOSITION archetype can be used, chosen by the kind of document. These are among the most general."
---

## Rationale

A clinically attested, coherent set of patient information. That's exactly what an openEHR composition is, and the composition is openEHR's unit of persistence.

## openEHR equivalent

A composition based on an openEHR template.

## Edge cases

A FHIR document (a Bundle with a Composition first) is a good *exchange* format for an openEHR composition. It is generated from openEHR, not stored alongside it.
