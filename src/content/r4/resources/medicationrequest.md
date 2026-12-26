---
name: MedicationRequest
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Medication orders and prescriptions. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-INSTRUCTION.medication_order.v3
  - openEHR-EHR-CLUSTER.dosage.v2
  - openEHR-EHR-CLUSTER.therapeutic_direction.v1
  - openEHR-EHR-CLUSTER.medication_authorisation.v0
---

## Rationale

An order is a clinical decision that belongs in the record. openEHR models orders natively as instructions, with the actions that carry them out.

## openEHR equivalent

An openEHR template for medication orders.
