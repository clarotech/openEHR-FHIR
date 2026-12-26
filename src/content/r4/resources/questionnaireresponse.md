---
name: QuestionnaireResponse
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Answers to a form or questionnaire. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-COMPOSITION.self_reported_data.v1
  - openEHR-EHR-OBSERVATION.symptom_sign_screening.v1
---

## Rationale

Answers given by or about the patient, such as screening tools, assessments and patient-reported outcomes, are clinical content.

## openEHR equivalent

A composition based on an openEHR template. The template replaces the Questionnaire definition (see Questionnaire).

## Edge cases

Purely administrative forms (registration or booking forms) are operational and belong in FHIR, but that is a minority use.
