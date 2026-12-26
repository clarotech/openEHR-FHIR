---
name: Medication
verdict: split
status: draft
basis: test
test:
  patient: partial
  record: partial
  meaning: partial
split: use
summary: "Product catalogue entries go to FHIR; patient-specific medication details go to openEHR, within the order."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.medication.v2
---

## Rationale

A standalone Medication resource is product reference data: code, form and ingredients. But when it describes the medication in *this patient's* order, especially compounded or extemporaneous preparations, those details are part of the clinical record and are captured within the openEHR order.

## openEHR equivalent

Medication details captured within the medication order, administration or statement template.

## Split by use

| Use | Persist in |
|---|---|
| Product catalogue or formulary entries | **FHIR** (or a terminology or drug-knowledge service) |
| Medication details for a specific patient's order, including compounded preparations | **openEHR**, within the order |
