---
name: Specimen
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: element
summary: "Specimen details relevant to results go to openEHR; container tracking and processing go to FHIR."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.specimen.v1
  - openEHR-EHR-CLUSTER.specimen_container.v1
  - openEHR-EHR-CLUSTER.specimen_processing.v1
---

## Rationale

A specimen's clinically relevant details, such as type, collection time, method and body site, are part of interpreting a result. They belong with the result in openEHR. Container tracking, storage, processing steps and logistics are laboratory operations.

## openEHR equivalent

Specimen details captured within the result or report template.

## Split by element

| Element(s) | Persist in |
|---|---|
| `type`, `collection` (collected time, method, body site, quantity, collector), `condition`, `note` relevant to interpretation | **openEHR**, within the result template |
| `identifier`, `accessionIdentifier`, `status`, `container`, `processing`, `parent`, `receivedTime` | **FHIR** (laboratory operations) |

## Edge cases

A laboratory information system usually owns specimen logistics. Keep the specimen identifier in the openEHR result so the two can be linked.
