---
name: Device
verdict: fhir
status: draft
basis: test
test:
  patient: partial
  record: no
  meaning: no
summary: "A device instance (asset, implant identity). Operational."
last_reviewed: null
---

## Rationale

Device identity, model, serial number, ownership and maintenance status are asset-management data.

## Edge cases

The clinical fact that a device was implanted in, or used for, a patient belongs in openEHR, as a procedure or device-use record carrying the device's identifiers (for example, its UDI).
