---
name: Bundle
verdict: fhir
status: reviewed
basis: test
test:
  patient: no
  record: no
  meaning: no
summary: "A container of resources. Kept in FHIR when a bundle itself is stored."
last_reviewed: 2026-12-19
---

## Rationale

A Bundle is a container: it groups resources for a transaction, a search result, a message, a document or a collection. The container is not itself about a patient's health, so it fails all three criteria.

Where a Bundle is stored as a whole, for example a received message or a FHIR document kept as it arrived, it is kept in FHIR.

## Contents

Each resource inside a Bundle is judged on its own verdict. A Bundle that carries clinical data, such as a FHIR document, has those contents persisted in openEHR, as the verdicts for the resources it contains direct.
