---
name: Communication
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: use
summary: "Clinical correspondence goes to openEHR; system notifications and operational messages go to FHIR."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.report.v1
  - openEHR-EHR-COMPOSITION.transfer_summary.v1
  - openEHR-EHR-COMPOSITION.request.v1
archetypes_note: "The right archetype depends on the kind of correspondence: a letter or report, a transfer of care, or a referral."
---

## Rationale

A clinical letter, an advice note to the patient, or a conversation with a clinical decision in it is part of the record. Automated notifications, reminders and operational messages are not.

## openEHR equivalent

An openEHR template for clinical correspondence and communications.

## Split by use

| Use | Persist in |
|---|---|
| Clinical correspondence and communications of clinical significance | **openEHR** |
| Notifications, reminders and operational messages | **FHIR** |
