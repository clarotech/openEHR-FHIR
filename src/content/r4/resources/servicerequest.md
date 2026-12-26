---
name: ServiceRequest
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Orders and referrals for services. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-INSTRUCTION.service_request.v1
  - openEHR-EHR-ACTION.service.v1
  - openEHR-EHR-COMPOSITION.request.v1
---

## Rationale

An order or referral is a clinical decision that belongs in the record. openEHR models it as an instruction with the actions that carry it out.

## openEHR equivalent

An openEHR template for service requests and referrals.

## Edge cases

Workflow tracking of the request's fulfilment, such as which department accepted it, is a FHIR Task.
