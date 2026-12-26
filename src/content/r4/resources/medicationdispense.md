---
name: MedicationDispense
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A medication supplied for the patient. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-ACTION.medication.v1
  - openEHR-EHR-CLUSTER.medication_supply_amount.v0
---

## Rationale

A dispense is a step in carrying out the patient's medication order: what was supplied, how much, and with what instructions. openEHR records it as an action against the order.

## openEHR equivalent

An openEHR template for medication actions (dispense).

## Edge cases

Pharmacy stock control, inventory and billing are operational and stay in FHIR or the pharmacy system. The dispense *to the patient* is the clinical part.
