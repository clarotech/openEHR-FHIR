---
name: Consent
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: use
summary: "Consent to treatment, advance directives and research consent go to openEHR; record-sharing consent goes to FHIR."
last_reviewed: null
archetypes:
  - openEHR-EHR-INSTRUCTION.informed_consent_request.v0
  - openEHR-EHR-ACTION.informed_consent.v0
  - openEHR-EHR-EVALUATION.advance_care_directive.v2
  - openEHR-EHR-EVALUATION.advance_intervention_decisions.v1
---

## Rationale

Consent to a clinical procedure is a clinical, medico-legal decision about one patient, so it passes the test. Consent governing *who may see or share records* is operational: it is enforced by access-control infrastructure, which works with FHIR Consent. FHIR R4's own `Consent.scope` codes line up with this split.

## openEHR equivalent

An openEHR template for consent to treatment or procedures, advance care directives (for example, DNACPR or refusal of treatment) and consent to take part in research.

## Split by use

| `Consent.scope` | Meaning | Persist in |
|---|---|---|
| `treatment` | Consent to a clinical procedure or treatment | **openEHR** |
| `adr` | Advance directive | **openEHR** |
| `research` | Consent to take part in research | **openEHR** |
| `patient-privacy` | Rules for accessing, sharing or disclosing records | **FHIR** |

## Edge cases

Systems that enforce consent may hold a derived FHIR Consent copy of a treatment or research consent for policy evaluation. That copy is derived, not the source of truth. Research *enrolment* tracking (ResearchSubject) stays in FHIR.
