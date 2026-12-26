---
name: Condition
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Problems and diagnoses. Core clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-EVALUATION.problem_diagnosis.v1
  - openEHR-EHR-CLUSTER.problem_qualifier.v2
  - openEHR-EHR-COMPOSITION.problem_list.v2
---

## Rationale

Problems and diagnoses are the backbone of the clinical record. All three criteria clearly pass.

## openEHR equivalent

An openEHR template for problems and diagnoses.
