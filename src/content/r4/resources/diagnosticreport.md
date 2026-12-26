---
name: DiagnosticReport
verdict: openehr
status: draft
basis: test
test:
  patient: yes
  record: yes
  meaning: yes
summary: "Results and interpretation of diagnostic tests. Clinical record."
last_reviewed: null
archetypes:
  - openEHR-EHR-OBSERVATION.laboratory_test_result.v1
  - openEHR-EHR-OBSERVATION.imaging_exam_result.v1
  - openEHR-EHR-COMPOSITION.report-result.v1
  - openEHR-EHR-CLUSTER.laboratory_test_analyte.v1
---

## Rationale

A laboratory, imaging or other diagnostic report, including its conclusions, is core clinical record content.

## openEHR equivalent

An openEHR template for diagnostic reports (for example, laboratory results or imaging reports).
