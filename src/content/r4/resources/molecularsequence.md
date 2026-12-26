---
name: MolecularSequence
verdict: split
status: draft
basis: test
test:
  patient: yes
  record: partial
  meaning: partial
split: element
summary: "Interpreted genomic findings go to openEHR; raw sequence and read data go to FHIR or a genomic store."
last_reviewed: null
archetypes:
  - openEHR-EHR-CLUSTER.genomic_variant_result.v1
  - openEHR-EHR-CLUSTER.reference_sequence.v1
  - openEHR-EHR-CLUSTER.genomic_substitution_variant.v1
archetypes_note: "Each kind of variant has its own cluster; substitution is one example."
---

## Rationale

Raw sequence data, reads, quality metrics and repository pointers are large, technical and not clinically meaningful without specialist tools. Interpreted findings, such as a reported variant and its clinical significance, are clinical record content.

## openEHR equivalent

An openEHR template for genomic findings and variant interpretations.

## Split by element

| Element(s) | Persist in |
|---|---|
| Interpreted variants and their clinical significance (as reported) | **openEHR** |
| `observedSeq`, `referenceSeq`, `quality`, `readCoverage`, `repository`, `structureVariant` raw detail | **FHIR**, or a dedicated genomic store referenced from FHIR |
