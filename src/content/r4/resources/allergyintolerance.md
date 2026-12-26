---
name: AllergyIntolerance
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Allergies and intolerances. Core clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-EVALUATION.adverse_reaction_risk.v2
  - openEHR-EHR-CLUSTER.adverse_reaction_event.v1
  - openEHR-EHR-EVALUATION.exclusion_specific.v1
  - openEHR-EHR-COMPOSITION.adverse_reaction_list.v1
archetypes_note: "Use the exclusion archetype for statements such as \"no known allergies\"."
---

## Rationale

A clinical judgement about one patient, kept for life, and meaningful on its own. It clearly passes all three criteria.

## openEHR equivalent

An openEHR template for adverse reaction risks (allergies and intolerances).
