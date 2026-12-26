---
name: DocumentReference
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: use
summary: "Clinical documents that are part of the patient's record go to openEHR; document-registry indexing goes to FHIR."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.media_file.v1
  - openEHR-EHR-COMPOSITION.report.v1
archetypes_note: "The media file cluster holds the document, or a link to it, with its metadata."
---

## Rationale

DocumentReference does two jobs. It can carry a document that is genuinely part of the patient's record, such as a scanned referral letter, an external discharge summary or a PDF report. That passes the test. It is also the index entry used by document registries to find and share documents, which is operational.

## openEHR equivalent

An openEHR template for external or scanned documents, holding the document (or a link to its binary content) with its clinical metadata.

## Split by use

| Use | Persist in |
|---|---|
| A document that forms part of the patient's clinical record (letters, scanned records, external reports) | **openEHR** |
| Registry or index entries for document sharing and discovery | **FHIR** |

## Edge cases

Large binary content usually sits in blob or document storage referenced from the openEHR composition. The *record* that the document is part of the patient's history is what lives in openEHR.
