---
name: ImmunizationRecommendation
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "A recommended immunisation plan for the patient. Clinical record."
last_reviewed: null
---

## Rationale

A recommendation made for this patient, such as which vaccine is due and when, can be medico-legally relevant ("was the patient advised?").

## openEHR equivalent

An openEHR template for immunisation recommendations.

## Edge cases

A forecast that is recalculated on demand by a decision-support service and never shown or acted on need not be persisted. Persist the recommendations that were issued.
