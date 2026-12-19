---
name: Questionnaire
verdict: openehr
status: draft
basis: definition-rule
test:
  patient: no
  record: no
  meaning: no
summary: "Defines a form. The openEHR template replaces it."
last_reviewed: null
---

## Rationale

Under the definition rule, a definition takes the verdict of the data it defines. QuestionnaireResponse goes to openEHR, so the form definition is the openEHR template. Storing a FHIR Questionnaire alongside a template that defines the same form gives two sources of truth.

## openEHR equivalent

An openEHR template is the definition of the form's content. The user interface can be generated from the template.

## Edge cases

A Questionnaire can be *generated from* the openEHR template to drive FHIR-based form tooling. That is an exchange or derived artefact, not the source of truth. Purely administrative forms stay in FHIR.
