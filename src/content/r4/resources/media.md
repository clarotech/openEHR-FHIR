---
name: Media
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Clinical photos, video and audio. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.media_file.v1
---

## Rationale

Clinical photographs, recordings and scans captured as part of care are part of the patient's record.

## openEHR equivalent

An openEHR template for clinical media, referencing the binary content held in blob or document storage.

## Edge cases

Diagnostic imaging held in PACS stays in DICOM storage (see ImagingStudy). This verdict covers clinical media captured outside PACS.
