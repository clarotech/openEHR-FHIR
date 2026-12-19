---
name: EpisodeOfCare
verdict: fhir
status: draft
basis: test
test:
  patient: yes
  record: no
  meaning: no
summary: "An organisational association for providing care. Operational."
last_reviewed: null
---

## Rationale

Tracks a period of responsibility: managing organisation, care manager, status and referral. That is operational care management. The clinical content created during the episode belongs in openEHR.

## Edge cases

If an episode carries clinical meaning in your setting (for example, a pregnancy episode), record that clinical meaning in openEHR (for example, as a problem or condition) and keep the administrative episode in FHIR.
