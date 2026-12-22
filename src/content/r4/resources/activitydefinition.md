---
name: ActivityDefinition
verdict: fhir
status: draft
basis: test
test:
  patient: no
  record: no
  meaning: no
summary: "Defines an activity that can be ordered or performed. Not about any one patient, so FHIR."
last_reviewed: null
---

## Rationale

An ActivityDefinition describes an activity that can be ordered or performed, in general. It is not about any one patient, so it fails the first criterion of the test.

The definition rule does not apply. That rule covers definitions of recorded content, such as a form or an observation, where the openEHR template would otherwise be a second definition of the same thing. An ActivityDefinition is a catalogue entry for something that can be done, not a definition of what is recorded.

## Edge cases

When an activity is ordered for a patient, the order is patient data and is persisted in openEHR, under its own verdict.
