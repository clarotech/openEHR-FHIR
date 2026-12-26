---
name: List
verdict: split
status: draft
basis: test
test:
  patient: partial
  record: partial
  meaning: partial
split: use
summary: "Curated clinical lists go to openEHR; worklists and operational lists go to FHIR."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.problem_list.v2
  - openEHR-EHR-COMPOSITION.medication_list.v1
  - openEHR-EHR-COMPOSITION.adverse_reaction_list.v1
  - openEHR-EHR-COMPOSITION.vaccination_list.v0
---

## Rationale

A curated clinical list, such as a problem list, a medication list or an allergy list, is a clinician-maintained part of the record. openEHR typically persists these as persistent compositions. Worklists, ward lists and other operational lists are coordination data.

## openEHR equivalent

A persistent composition based on an openEHR template (for example, a problem list or medication list).

## Split by use

| Use | Persist in |
|---|---|
| Curated clinical lists maintained as part of the record | **openEHR** |
| Worklists, ward lists, operational or ad-hoc lists | **FHIR** |

## Edge cases

A list generated on the fly by a query is a view, not something to persist. Use AQL in openEHR, or FHIR search.
