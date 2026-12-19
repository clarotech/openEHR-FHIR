---
name: StructureDefinition
verdict: fhir
status: reviewed
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Defines FHIR resources, profiles and extensions. FHIR infrastructure."
last_reviewed: 2026-12-19
---

## Rationale

Defines the shape of FHIR data. It describes FHIR structures, not clinical content stored in openEHR, so under the definition rule it stays in FHIR.

## Edge cases

A FHIR profile can be derived from an openEHR template for exchange purposes. That profile is still a FHIR artefact. The openEHR template remains the source of truth for what is persisted.
