---
name: AuditEvent
verdict: fhir
status: draft
basis: test
test:
  patient: partial
  record: no
  meaning: no
summary: "A security and system log entry. Operational."
last_reviewed: null
---

## Rationale

A log of system events, such as access, queries and logins. Even when the logged access was to openEHR data, the log entry is not part of the clinical record and isn't clinically meaningful on its own (it fails criterion 3).

## Edge cases

This covers *access* logging. The audit of *changes* to openEHR data is part of openEHR itself (see Provenance).
