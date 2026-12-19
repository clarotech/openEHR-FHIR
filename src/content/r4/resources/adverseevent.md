---
name: AdverseEvent
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "An adverse event affecting a patient. Clinical record."
last_reviewed: null
---

## Rationale

An event that harmed, or could have harmed, a patient is a medico-legal part of their record, and is clinically meaningful on its own.

## openEHR equivalent

An openEHR template for adverse events affecting the patient.

## Edge cases

Organisational incident-management and regulatory reporting workflows (case handling, investigations, near misses with no affected patient) are operational and can stay in FHIR or an incident system. The patient's clinical record of the event belongs in openEHR.
