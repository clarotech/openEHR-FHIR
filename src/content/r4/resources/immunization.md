---
name: Immunization
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A vaccine given to the patient. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-ACTION.medication.v1
  - openEHR-EHR-CLUSTER.medication.v2
  - openEHR-EHR-COMPOSITION.vaccination_list.v0
archetypes_note: "A vaccination can be recorded as a medication action, with the vaccine in the medication cluster."
---

## Rationale

An immunisation given to the patient is kept for life and is medico-legally significant.

## openEHR equivalent

An openEHR template for immunisation administration.
