---
name: Encounter
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: element
summary: "Administrative encounter management in FHIR; the clinical context of what was recorded in openEHR."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.encounter.v1
  - openEHR-EHR-EVALUATION.reason_for_encounter.v1
  - openEHR-EHR-COMPOSITION.transfer_summary.v1
archetypes_note: "The clinical context (time, setting, facility, participants) is part of every composition, not an archetype."
---

## Rationale

Encounter is mostly operational: admission and discharge, location and bed movements, class, status history, billing and accounting links. openEHR doesn't do encounter management. But each openEHR composition carries its own clinical context: when, where and by whom it was recorded, and in what setting. So the clinical meaning of an encounter is already captured in openEHR.

## openEHR equivalent

The clinical context of each composition (start time, setting, health-care facility, participants), plus templates for clinical content such as reason for encounter and the clinical part of a discharge summary.

## Split by element

| Element(s) | Persist in |
|---|---|
| `identifier`, `status`, `statusHistory`, `class`, `classHistory`, `type`, `serviceType`, `priority` | **FHIR** |
| `episodeOfCare`, `basedOn`, `appointment`, `account`, `serviceProvider`, `partOf` | **FHIR** |
| `location` (bed and ward movements), `hospitalization` admin details (pre-admission identifier, origin, destination, admit source) | **FHIR** |
| `period`, `participant` | **FHIR** for the administrative record, *and* in openEHR composition context for each clinical record |
| `reasonCode`, `reasonReference`, `diagnosis` | **openEHR**: reason for encounter, and problem/diagnosis records |
| `hospitalization.dischargeDisposition`, diet and special arrangements | **openEHR** when clinically relevant (for example, in a discharge summary) |

## Edge cases

Link the two: openEHR compositions can hold the FHIR Encounter identifier in their context, so administrative and clinical views can be joined.
