---
name: CareTeam
verdict: fhir
status: draft
basis: test
test:
  patient: yes
  record: no
  meaning: no
summary: "Who participates in the patient's care. Operational."
last_reviewed: null
---

## Rationale

Team membership, roles and contact details for coordinating care. That is coordination data, not clinical content.

## Edge cases

Clinically significant responsibility, such as the named responsible clinician on a discharge summary, is recorded as part of the relevant openEHR composition.
