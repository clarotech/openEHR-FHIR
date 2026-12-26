---
name: RequestGroup
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A group of related requests for the patient (for example, an order set instance). Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.request.v1
  - openEHR-EHR-INSTRUCTION.service_request.v1
  - openEHR-EHR-INSTRUCTION.medication_order.v3
---

## Rationale

A set of orders made together for the patient. In openEHR this is simply a composition containing several orders.

## openEHR equivalent

A composition, based on an openEHR template, containing the related orders.
