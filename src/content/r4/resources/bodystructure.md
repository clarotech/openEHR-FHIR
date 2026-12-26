---
name: BodyStructure
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A specific anatomical location or structure on the patient (for example, a lesion). Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.anatomical_location.v1
  - openEHR-EHR-CLUSTER.anatomical_location_relative.v2
  - openEHR-EHR-CLUSTER.anatomical_location_precise.v0
archetypes_note: "These clusters sit inside the archetype that records the finding or procedure."
---

## Rationale

Describes a particular structure on this patient, such as a tracked lesion or a tattoo. That is clinical data about the patient.

## openEHR equivalent

Anatomical location details captured within the relevant template.
