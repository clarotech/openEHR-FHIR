---
name: ImagingStudy
verdict: fhir
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: no
summary: "An index of a DICOM study. The images stay in PACS."
last_reviewed: null
---

## Rationale

ImagingStudy is a manifest of DICOM series and instances. It is not meaningful on its own (criterion 3) without the PACS that holds the images. The images stay in DICOM storage, and the clinical interpretation (the imaging report) goes to openEHR as a DiagnosticReport equivalent.

## Edge cases

Store the study instance UID in the openEHR imaging report so the report links to the images.
