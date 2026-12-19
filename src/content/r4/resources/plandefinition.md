---
name: PlanDefinition
verdict: openehr
status: draft
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Defines clinical protocols, order sets and decision-support rules. Takes the verdict of the clinical data it defines."
last_reviewed: null
---

## Rationale

Under the definition rule, a definition takes the verdict of the data it defines. Order sets and clinical protocols define clinical orders and care plans, which go to openEHR.

## openEHR equivalent

An openEHR template for the order set or care plan, with any executable protocol logic held by openEHR-aligned guideline or task-planning tooling.

## Edge cases

PlanDefinitions that orchestrate purely operational workflows stay in FHIR. Decision-support rules are a grey area: many teams run them in FHIR-based decision-support engines (for example, CDS Hooks with CQL). That is fine, as long as the clinical data and outcomes are persisted in openEHR.
