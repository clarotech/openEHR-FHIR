---
name: CodeSystem
verdict: fhir
status: reviewed
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Declares a code system. Terminology infrastructure."
last_reviewed: 2026-12-19
---

## Rationale

Terminology stays in FHIR. openEHR systems depend on external terminology services, and those services commonly expose FHIR terminology APIs. openEHR data *references* codes, it doesn't own the code systems.
