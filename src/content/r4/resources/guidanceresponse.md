---
name: GuidanceResponse
verdict: fhir
status: draft
basis: test
test:
  patient: yes
  record: no
  meaning: no
summary: "Output from a decision-support service. Operational."
last_reviewed: null
---

## Rationale

The response from a decision-support service is transient system output. If the guidance is acted on, the clinical decision is recorded in openEHR. The guidance message itself is not record content.

## Edge cases

If decision-support output must be retained for medico-legal reasons, record what was shown to the clinician and their response in openEHR (see DetectedIssue).
