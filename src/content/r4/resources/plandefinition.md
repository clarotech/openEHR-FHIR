---
name: PlanDefinition
verdict: fhir
status: draft
basis: test
test:
  patient: no
  record: no
  meaning: no
summary: "Defines clinical protocols, order sets and decision-support rules. Not about any one patient, so FHIR."
last_reviewed: null
---

## Rationale

A PlanDefinition describes a protocol, order set or decision-support rule in general. It is not about any one patient, so it fails the first criterion of the test.

The definition rule does not apply. That rule covers definitions of recorded content, such as a form or an observation, where the openEHR template would otherwise be a second definition of the same thing. A PlanDefinition is knowledge about how care should be delivered, not a definition of what is recorded.

## Edge cases

When a plan is applied to a patient, the result is patient data: the orders and care plan it produces are persisted in openEHR, under their own verdicts.
