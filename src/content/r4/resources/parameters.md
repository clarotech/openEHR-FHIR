---
name: Parameters
verdict: fhir
status: reviewed
basis: test
test:
  patient: no
  record: no
  meaning: no
summary: "Operation inputs and outputs. Kept in FHIR if stored at all."
last_reviewed: 2026-12-19
---

## Rationale

Parameters carries the inputs and outputs of FHIR operations. It is not about a patient's health, so it fails all three criteria.

The FHIR specification states that Parameters has no RESTful endpoint and is not normally persisted. Where a system does keep it, for example the inputs to a long-running operation, it is kept in FHIR. Clinical resources carried inside Parameters are judged on their own verdicts.
