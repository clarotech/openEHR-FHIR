---
name: CommunicationRequest
verdict: fhir
status: draft
basis: test
test:
  patient: yes
  record: no
  meaning: no
summary: "A request to send a communication. Operational."
last_reviewed: null
---

## Rationale

Mostly workflow, such as sending a reminder, notifying a team or contacting the patient. The resulting clinically significant communication is recorded in openEHR (see Communication).

## Edge cases

If a request to communicate is itself a clinical instruction (for example, "inform the patient of their diagnosis"), record it as a clinical instruction in openEHR.
