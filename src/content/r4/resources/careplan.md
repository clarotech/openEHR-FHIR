---
name: CarePlan
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Planned care for the patient. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.care_plan.v0
  - openEHR-EHR-INSTRUCTION.care_plan_request.v0
  - openEHR-EHR-ACTION.care_plan.v0
  - openEHR-EHR-EVALUATION.goal.v1
---

## Rationale

Clinical intent for the patient: what is planned and why. Part of the record.

## openEHR equivalent

An openEHR template for care plans.
