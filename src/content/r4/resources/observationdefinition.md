---
name: ObservationDefinition
verdict: openehr
status: draft
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Defines an observation (units, ranges). The openEHR template and archetypes define this."
last_reviewed: null
archetypes:
  - openEHR-EHR-OBSERVATION.blood_pressure.v2
archetypes_note: "The archetype is itself the definition. For example, the blood pressure archetype defines the structure, units and constraints of a blood pressure."
---

## Rationale

Under the definition rule, a definition takes the verdict of the data it defines. Observations are persisted in openEHR, so their definitions (data types, units, permitted values) are the openEHR templates and archetypes. A separate ObservationDefinition would be a second source of truth.

## openEHR equivalent

An openEHR template, and the archetypes it uses, define the observation's structure, units and constraints.

## Edge cases

Laboratory test catalogue data (orderable test codes, turnaround times, specimen requirements) is operational and can stay in FHIR.
