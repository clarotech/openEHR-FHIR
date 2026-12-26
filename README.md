# openEHR and FHIR: who persists what

A documentation site that works through every FHIR R4 resource and says whether its data should be
**persisted in openEHR** or **persisted as FHIR**.

- **openEHR** persists patient-centric health data: the clinical record.
- **FHIR** persists operational data: identity, scheduling and workflow, the organisation, finance, terminology and infrastructure.
- **Exchange is always FHIR.** Verdicts are about persistence only.

Each verdict is judged against a published three-part decision test, plus a definition rule for definition
resources. See `src/pages/decision-test.astro`.

## Working on the site

```sh
npm install
npm run dev              # local preview at http://localhost:4321
npm run check:resources  # completeness and consistency check
npm run build            # runs the check, builds to dist/, draws preview images, checks internal links
npm run check:links -- --external  # also checks every external link (slow)
npm run fetch:ckm        # refreshes archetype names and statuses from the CKM
```

After `astro build`, the `postbuild` step runs two scripts:

- `scripts/og-images.mjs` draws a 1200×630 social preview image for every page into `dist/og/`, with the page's
  title, description and, on resource pages, its verdict. `Base.astro` adds the Open Graph tags that point at it.
- `scripts/check-links.mjs` checks every internal link and `#anchor` in `dist/`, and fails the build on a broken
  one.

The build also publishes the verdicts as data at `/r4/verdicts.json` (from `src/pages/r4/verdicts.json.ts`): every
resource with its verdict, test results, split, suggested archetypes and the elements that reference openEHR data.

## How the content is organised

| Path | What it is |
|---|---|
| `data/fhir-r4-resources.json` | Frozen copy of the [R4 v4.0.1 resource list](https://hl7.org/fhir/R4/resourcelist.html): name, group, category, description, spec link. Do not edit by hand. |
| `data/fhir-r4-references.json` | Frozen list of every Reference and canonical element of each R4 resource, with its target types, from the R4 definitions package. Used to work out the FHIR→openEHR references tags. Do not edit by hand. |
| `data/fhir-r4-structures.json` | Frozen, trimmed R4 StructureDefinition snapshots for every resource, from the R4 definitions package. Used to draw the FHIR Model treeviews. Do not edit by hand. |
| `public/fhir-tree/` | Treeview icons from the FHIR specification (CC0). |
| `src/content/r4/resources/<name>.md` | One page per resource. This is where verdicts live. |
| `scripts/check-resources.mjs` | Build check. Fails if any resource is missing, a page names a non-R4 resource, or fields are invalid or inconsistent. |
| `src/pages/` | Premise, decision test, verdicts explained, the index and the resource page template. |
| `src/styles/global.css` | All styling, driven by CSS custom properties at the top of the file. |

The list was built from the page's *Categorized* tab (146 resources). The page's *Alphabetical* tab leaves out
`SubstanceNucleicAcid`, but it is a real R4 resource and is included here.

### Resource page front-matter

```yaml
---
name: Encounter              # must match the R4 resource name
verdict: split               # openehr | fhir | split | not-applicable
status: draft                # draft | reviewed
basis: test                  # test | definition-rule | not-applicable
test:                        # yes | no | partial for each criterion
  patient: yes               # 1. about one identified patient's health or care
  record: partial            # 2. belongs in the long-term medico-legal record
  meaning: partial           # 3. clinically meaningful on its own, years later
split: element               # element | use (Split only)
summary: "One line shown in the index."
last_reviewed: null          # required (YYYY-MM-DD) once status is reviewed
archetypes:                  # suggested CKM archetypes (openEHR and Split only)
  - openEHR-EHR-EVALUATION.reason_for_encounter.v1
archetypes_note: "Optional note shown with the suggestions, or in place of them when none fits."
---
```

The body needs these sections:

- `## Rationale`: always.
- `## openEHR equivalent`: for openEHR and Split verdicts.
- `## Split by element` or `## Split by use`: for Split verdicts.
- `## Edge cases`: optional.

The page template adds the "What it is" description, the test-result table and the exchange note automatically.

The check also enforces consistency:

- An openEHR verdict reached by the test needs all three criteria to be `yes`.
- A FHIR verdict reached by the test needs at least one `no`.
- Not applicable always goes with `basis: not-applicable`.

### Suggested archetypes

openEHR and Split pages suggest archetypes from the openEHR Clinical Knowledge Manager (CKM), or give an
`archetypes_note` saying why none fits. They appear in a box beneath the "openEHR equivalent" heading, inserted by
the Markdown plugin in `src/lib/archetype-suggestions.mjs`. The box says they are suggestions, not a definitive
mapping.

Each archetype's name and CKM status (published, draft and so on) come from `data/ckm-archetypes.json`. After
adding or changing suggestions, refresh that file from the CKM:

```sh
npm run fetch:ckm
```

The script warns about any archetype the CKM doesn't know, or that has a newer version. The resource check fails if
a page suggests an archetype missing from the file. The build itself never calls the CKM.

### FHIR→openEHR references tags

Resources with a FHIR or Split verdict are tagged **FHIR→openEHR references** when one of their Reference
or canonical elements names a resource with an openEHR verdict as a target, or accepts any resource type. The tag is worked out at build time in
`src/lib/openehr-references.ts`, so there is nothing to edit by hand. It updates when a verdict changes.

To remove the tag from a resource whose references never point at openEHR data, add `no_openehr_references` to its front matter
with the reason, for example `no_openehr_references: "Its references point at other definitions, not at patient data."`
The page shows the reason under **No FHIR→openEHR references**.

### FHIR Model tab and treeview

Every resource page has two tabs: **Guidance** (the page content) and **Model**.
The FHIR Model tab shows the resource's R4 structure as a treeview styled after the FHIR specification's structure tables,
built by `src/lib/tree.ts` and `src/components/FhirTree.astro`. Reference targets are shown as pills: red for a
resource persisted in openEHR, amber for any resource type, and green for any other resource.

### Reviewing a verdict

Every page starts as `status: draft`, with a proposed verdict. To confirm it, edit the page and set
`status: reviewed` and `last_reviewed: YYYY-MM-DD`. The build reports how many pages are still draft.

## Deployment

`.github/workflows/deploy.yml` builds on every pull request, which runs the resource check. It also deploys to
GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

`.github/workflows/links.yml` checks the external links (HL7, openEHR, CKM) every Monday, and on demand from the
Actions tab. It runs separately so that a slow or briefly unavailable external site never blocks a deploy. A
401, 403 or 429 answer is reported as a warning, since some sites refuse automated requests.

### Analytics

The deployed site counts page views with [GoatCounter](https://www.goatcounter.com/), which sets no cookies.
To switch it on, add a repository variable (**Settings → Secrets and variables → Actions → Variables**) named
`GOATCOUNTER_CODE` holding the site code: the `CODE` in `CODE.goatcounter.com`. Without the variable, and in local
and pull-request builds, no analytics script is added.

## Challenging a verdict

Open a **Challenge a verdict** issue. It asks which resource, which criteria are misjudged, and why.

## Suggestions and comments

Open a **Suggestion or comment** issue (`.github/ISSUE_TEMPLATE/suggestion-or-comment.yml`, label `suggestion`).
The site links to it from the **Project** menu, the home page disclaimer, and a **Comment on this page** link in
every page's footer, which fills in the page's address.

## Licence

© 2026 Clarotech.

The project is under two licences:

- **Content** is licensed under [CC BY 4.0](LICENSE). Content means the verdicts and resource pages in
  `src/content/`, and the written guidance, explanations and examples on the site's pages. You may reuse and
  adapt it for any purpose, including commercial use, as long as you credit this project and link to it.
- **Code** is licensed under the [MIT License](LICENSE-CODE). Code means the source that builds the site:
  components, layouts, page templates, styles, scripts and configuration.

Where a file mixes the two, as an `.astro` page with written guidance does, the written text is content and
the markup and logic around it are code.

The treeview icons in `public/fhir-tree/` and the data in `data/` come from the FHIR
specification, which is published under CC0. The GitHub and LinkedIn icons in the footer are from [Font Awesome Free](https://fontawesome.com) 5.15.4, licensed under CC BY 4.0.
FHIR® is a registered trademark of HL7. openEHR® is a trademark of the openEHR Foundation.
