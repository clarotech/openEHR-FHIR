---
name: MedicationStatement
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A statement of medication use (current or past). Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-OBSERVATION.medication_statement.v0
  - openEHR-EHR-EVALUATION.medication_summary.v1
  - openEHR-EHR-COMPOSITION.medication_list.v1
---

## Rationale

What the patient is, or was, taking. Core clinical record content, typically maintained as a medication list.

## openEHR equivalent

An openEHR template for medication statements or a medication list.
