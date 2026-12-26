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
archetypes:
  - openEHR-EHR-CLUSTER.adverse_reaction_event.v1
  - openEHR-EHR-EVALUATION.adverse_reaction_risk.v2
archetypes_note: "These cover reactions to a substance. CKM has no archetype for adverse events in general, such as patient-safety incidents, so those may need a local archetype."
---

## Rationale

An event that harmed, or could have harmed, a patient is a medico-legal part of their record, and is clinically meaningful on its own.

## openEHR equivalent

An openEHR template for adverse events affecting the patient.

## Edge cases

Organisational incident-management and regulatory reporting workflows (case handling, investigations, near misses with no affected patient) are operational and can stay in FHIR or an incident system. The patient's clinical record of the event belongs in openEHR.
