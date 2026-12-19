---
name: Binary
verdict: not-applicable
status: draft
basis: not-applicable
test:
  patient: no
  record: no
  meaning: no
summary: "Raw content bytes. Takes the verdict of whatever references it."
last_reviewed: null
---

## Rationale

Binary is a storage container for raw content, such as a PDF or an image. It has no meaning of its own: whether the content belongs to openEHR or FHIR is decided by the resource or composition that references it.

## Edge cases

In practice, binary content referenced by openEHR compositions is usually held in blob or document storage. Exposing it through a FHIR Binary endpoint is an exchange concern.
