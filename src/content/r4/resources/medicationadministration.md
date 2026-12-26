---
name: MedicationAdministration
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A medication given to the patient. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-ACTION.medication.v1
  - openEHR-EHR-CLUSTER.medication.v2
  - openEHR-EHR-CLUSTER.dosage.v2
---

## Rationale

What was actually given to the patient. Core clinical record content.

## openEHR equivalent

An openEHR template for medication administration (the actions carrying out a medication order).
