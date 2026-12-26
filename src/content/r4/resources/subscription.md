---
name: Subscription
verdict: split
status: reviewed
basis: test
test:
  patient: partial
  record: partial
  meaning: partial
split: use
summary: "Subscriptions to openEHR-persisted clinical data go with openEHR; subscriptions to FHIR-persisted data stay in FHIR."
last_reviewed: 2026-12-19
archetypes:
  - openEHR-EHR-INSTRUCTION.notification.v0
archetypes_note: "An early-stage archetype for a notice triggered at a time or by an event."
---

## Rationale

A Subscription asks to be notified when data matching its criteria changes. Some subscriptions are about one patient's care, for example a clinician asking to be told when that patient's results arrive. Others are purely operational, for example watching for new appointments or tasks.

A change can only be detected where the data is persisted. So a subscription goes with the data it watches: when its criteria name a resource whose verdict is openEHR, the subscription is managed with openEHR; otherwise it stays in FHIR. Notifications are still delivered over FHIR, as all exchange is.

## openEHR equivalent

An openEHR template for a clinical notification request: who is to be notified, about which patient and which kind of clinical data, and for how long. The openEHR system raises the event when matching data is committed.

## Split by use

| What `Subscription.criteria` watches | Example | Persist in |
|---|---|---|
| A resource whose verdict is openEHR | `Observation?patient=123&category=laboratory` | **openEHR** |
| A resource whose verdict is FHIR | `Appointment?status=booked`, `Task?owner=…` | **FHIR** |

## Edge cases

A Split resource, such as Encounter, is watched where the elements in the criteria are persisted. System-wide subscriptions, such as feeds for analytics or integration, are operational and stay in FHIR even when they watch clinical data.
