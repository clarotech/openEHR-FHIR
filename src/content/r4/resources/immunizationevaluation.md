---
name: ImmunizationEvaluation
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "An evaluation of whether doses count towards protection. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-EVALUATION.vaccination_summary.v0
archetypes_note: "The vaccination summary records status for each disease. CKM has no archetype for evaluating a single dose against a schedule."
---

## Rationale

A patient-specific clinical evaluation against a schedule. It is part of the patient's immunisation record.

## openEHR equivalent

An openEHR template for immunisation evaluation.
