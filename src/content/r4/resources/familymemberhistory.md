---
name: FamilyMemberHistory
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Relatives' health history, as relevant to the patient. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-EVALUATION.family_history.v2
  - openEHR-EHR-OBSERVATION.family_history_screening_questionnaire.v1
---

## Rationale

It is recorded *in the patient's record* because it informs their care and risk. It passes all three criteria.

## openEHR equivalent

An openEHR template for family history.
