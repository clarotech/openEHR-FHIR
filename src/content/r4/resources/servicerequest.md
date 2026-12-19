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
---

## Rationale

An order or referral is a clinical decision that belongs in the record. openEHR models it as an instruction with the actions that carry it out.

## openEHR equivalent

An openEHR template for service requests and referrals.

## Edge cases

Workflow tracking of the request's fulfilment, such as which department accepted it, is a FHIR Task.
