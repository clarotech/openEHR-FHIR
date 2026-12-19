---
name: ActivityDefinition
verdict: openehr
status: draft
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Defines a clinical activity that can be ordered. Takes the verdict of the orders it defines."
last_reviewed: null
---

## Rationale

Under the definition rule, a definition takes the verdict of the data it defines. ActivityDefinition defines clinical requests, and orders go to openEHR, so the definition belongs with the openEHR templates that define those orders.

## openEHR equivalent

An openEHR template defining the order, with any executable workflow logic held by openEHR-aligned guideline or task-planning tooling.

## Edge cases

Definitions of purely operational activities (for example, an administrative task) stay in FHIR.
