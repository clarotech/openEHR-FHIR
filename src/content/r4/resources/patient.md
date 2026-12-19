---
name: Patient
verdict: fhir
status: reviewed
basis: test
test:
  patient: yes
  record: no
  meaning: partial
summary: "Demographics and identity. Operational."
last_reviewed: 2026-12-19
---

## Rationale

Demographics and identifiers are identity data. They change over time and are managed for administration, not as part of the clinical record. openEHR deliberately keeps demographics outside the EHR: the EHR refers to its subject by an external identifier. openEHR's own demographic model is rarely used in practice.

## Edge cases

Some patient attributes are clinically significant, for example gender identity or sex for clinical use. When they matter clinically they should also be recorded in openEHR as clinical statements. The FHIR Patient resource remains the administrative identity record.
