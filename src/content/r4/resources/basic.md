---
name: Basic
verdict: split
status: draft
basis: test
test:
  patient: partial
  record: partial
  meaning: partial
split: use
summary: "Clinical concepts not modelled elsewhere go to openEHR; operational concepts go to FHIR."
last_reviewed: null
archetypes_note: "Basic stands in for many different concepts, so no single archetype fits. Search the CKM for the concept the Basic resource represents."
---

## Rationale

Basic is FHIR's placeholder for concepts that have no dedicated resource. Where the concept is clinical, modelling it in an openEHR template is exactly what openEHR is for. Where it is operational, Basic (or a better-fitting resource) stays in FHIR.

## openEHR equivalent

An openEHR template modelling the clinical concept properly, instead of a generic Basic resource with extensions.

## Split by use

| Use | Persist in |
|---|---|
| A clinical concept about the patient with no dedicated FHIR resource | **openEHR** |
| An operational or administrative concept | **FHIR** |
