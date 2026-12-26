---
name: NutritionOrder
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Diet and nutrition orders. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-INSTRUCTION.service_request.v1
  - openEHR-EHR-EVALUATION.food_nutrition_summary.v0
archetypes_note: "CKM has no nutrition order archetype. A service request can carry the order, with the diet details in a local cluster."
---

## Rationale

An order is a clinical decision that belongs in the record.

## openEHR equivalent

An openEHR template for nutrition orders.
