---
name: OperationOutcome
verdict: fhir
status: reviewed
basis: test
test:
  patient: no
  record: no
  meaning: no
summary: "Errors, warnings and information from an operation. Kept in FHIR when stored."
last_reviewed: 2026-12-19
---

## Rationale

OperationOutcome reports the result of an action: errors, warnings and information about a request or a validation. It is about the processing, not about a patient's health, so it fails all three criteria.

Where outcomes are stored, for example with a message response, a batch result or a Task's output, they are kept in FHIR.
