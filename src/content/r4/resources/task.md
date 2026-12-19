---
name: Task
verdict: fhir
status: draft
basis: test
test:
  patient: partial
  record: no
  meaning: no
summary: "Workflow state for an activity. Operational."
last_reviewed: null
---

## Rationale

Tracks who is doing what, and the status of a piece of work. It is coordination data that loses meaning once the process ends. The clinical request a Task fulfils, and the clinical outcome, belong in openEHR.
