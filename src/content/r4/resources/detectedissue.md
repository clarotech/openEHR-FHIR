---
name: DetectedIssue
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A detected clinical issue (for example, a drug interaction) and how it was managed. Clinical record."
last_reviewed: null
---

## Rationale

When an issue such as a drug–drug interaction is raised and a clinician acknowledges or overrides it, that decision is medico-legally significant and part of the patient's record.

## openEHR equivalent

An openEHR template for detected clinical issues and their management (for example, an override with reasons).

## Edge cases

Transient decision-support alerts that are shown and dismissed without clinical significance need not be persisted at all. Persist the ones that were acted on, overridden, or that changed care.
