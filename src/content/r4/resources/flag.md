---
name: Flag
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: use
summary: "Clinical alerts go to openEHR; administrative flags go to FHIR."
last_reviewed: null
---

## Rationale

Flags warn users about something. Some are clinical, such as a falls risk, an infection-control alert or a difficult airway, and are part of the patient's record. Others are administrative, such as outstanding debt or an interpreter being required for booking.

## openEHR equivalent

An openEHR template for clinical alerts or warnings. Often the underlying clinical fact (a risk assessment, a problem) is the real record, and the alert is a view over it.

## Split by use

| Use | Persist in |
|---|---|
| Clinical alerts and warnings (clinical risk, infection control, safeguarding) | **openEHR** |
| Administrative flags (financial, booking, logistics) | **FHIR** |
