---
name: VisionPrescription
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A prescription for glasses or contact lenses. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.refraction_details.v0
  - openEHR-EHR-OBSERVATION.refraction.v0
  - openEHR-EHR-INSTRUCTION.therapeutic_item_order.v1
archetypes_note: "CKM has no vision prescription archetype. The refraction details cluster can request a new prescription, and the therapeutic item order can order the lenses."
---

## Rationale

A prescription is a clinical order based on examination findings.

## openEHR equivalent

An openEHR template for vision prescriptions.
