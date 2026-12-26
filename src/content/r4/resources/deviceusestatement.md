---
name: DeviceUseStatement
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A statement that the patient uses a device. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-EVALUATION.device_summary.v0
  - openEHR-EHR-CLUSTER.device.v1
---

## Rationale

A record of a device the patient uses or has implanted. Clinically meaningful and part of the record.

## openEHR equivalent

An openEHR template for medical device use.
