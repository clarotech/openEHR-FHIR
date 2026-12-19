---
name: MessageHeader
verdict: fhir
status: reviewed
basis: test
test:
  patient: no
  record: no
  meaning: no
summary: "The header of a FHIR message. Kept in FHIR when messages are stored."
last_reviewed: 2026-12-19
---

## Rationale

MessageHeader identifies a FHIR message: its event, source, destination and the resources it focuses on. It describes the exchange, not a patient's health, so it fails all three criteria.

Where messages are stored, for example in a message log or for replay and reconciliation, the header is kept in FHIR. Clinical resources carried in the message are judged on their own verdicts.
