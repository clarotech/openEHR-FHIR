---
name: BiologicallyDerivedProduct
verdict: fhir
status: draft
basis: test
test:
  patient: partial
  record: no
  meaning: no
summary: "A product such as blood or tissue. Operational product tracking."
last_reviewed: null
---

## Rationale

Tracks the product (units of blood, tissue, cells): collection, processing and storage. That is operational and inventory data.

## Edge cases

The *transfusion* or *transplant* given to a patient is a clinical procedure and belongs in openEHR, referencing the product's identifier.
