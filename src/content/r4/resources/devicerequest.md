---
name: DeviceRequest
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "An order for a medical device. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-INSTRUCTION.therapeutic_item_order.v1
  - openEHR-EHR-CLUSTER.device.v1
---

## Rationale

An order for a device for the patient, such as a wheelchair or an insulin pump, is a clinical decision that belongs in the record.

## openEHR equivalent

An openEHR template for device orders.
