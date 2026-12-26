---
name: Observation
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Measurements, findings and results. Core clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-OBSERVATION.blood_pressure.v2
  - openEHR-EHR-OBSERVATION.pulse.v2
  - openEHR-EHR-OBSERVATION.body_temperature.v2
  - openEHR-EHR-OBSERVATION.body_weight.v2
  - openEHR-EHR-OBSERVATION.laboratory_test_result.v1
  - openEHR-EHR-OBSERVATION.exam.v1
archetypes_note: "Each kind of observation has its own archetype. These are common examples."
---

## Rationale

Vital signs, lab results, scores, findings and social history. These are the most common clinical data, and they pass all three criteria.

## openEHR equivalent

An openEHR template for the relevant observations (vital signs, results, scores, findings).
