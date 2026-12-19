---
name: RelatedPerson
verdict: fhir
status: draft
basis: test
test:
  patient: partial
  record: no
  meaning: no
summary: "A person related to the patient (carer, next of kin). Operational."
last_reviewed: null
---

## Rationale

Contact and relationship details for people involved with the patient. That's demographic and administrative data.

## Edge cases

Clinically relevant facts *about* relatives, such as their conditions, belong in openEHR (see FamilyMemberHistory). So do clinical statements such as who has caring responsibilities when that matters to care.
