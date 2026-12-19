---
name: ResearchSubject
verdict: fhir
status: draft
basis: test
test:
  patient: yes
  record: no
  meaning: no
summary: "A patient's enrolment in a study. Operational."
last_reviewed: null
---

## Rationale

Enrolment tracking for a study: status, arm and period. That is research administration.

## Edge cases

The patient's *consent* to take part in research belongs in openEHR (see Consent). Clinical data collected during the study is persisted in openEHR like any other clinical data.
