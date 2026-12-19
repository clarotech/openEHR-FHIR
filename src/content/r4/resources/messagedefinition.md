---
name: MessageDefinition
verdict: fhir
status: reviewed
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Defines a FHIR message type. Exchange infrastructure."
last_reviewed: 2026-12-19
no_bindings: "Its references point at other definitions, such as the ActivityDefinition or PlanDefinition it is based on, not at patient data persisted in openEHR."
---

## Rationale

Defines FHIR messaging, which is exchange. Exchange is always FHIR.
