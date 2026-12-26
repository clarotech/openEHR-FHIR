/**
 * The verdicts as data: /r4/verdicts.json, built from the resource pages on every build.
 * One entry per FHIR R4 resource, with its verdict, test results, split kind, suggested archetypes and the
 * elements with FHIR->openEHR references. Licensed CC BY 4.0, like the rest of the content.
 */
import type { APIRoute } from 'astro';
import { getResources, resourceHref, href, fhirList } from '../../lib/resources';
import { computeOpenehrReferences } from '../../lib/openehr-references';
import { REPO_URL, SITE_VERSION } from '../../lib/site';
import ckmData from '../../../data/ckm-archetypes.json';

const ckm = ckmData.archetypes as Record<string, { name: string; status: string; cid: string }>;

export const GET: APIRoute = async ({ site }) => {
  const resources = await getResources();
  const openehrRefs = computeOpenehrReferences(resources);
  const abs = (path: string) => (site ? new URL(path, site).href : path);

  const body = {
    title: 'openEHR & FHIR: who persists what',
    description: 'For every FHIR R4 resource, whether its data is persisted in openEHR or in FHIR.',
    version: SITE_VERSION,
    generated: new Date().toISOString().slice(0, 10),
    fhirVersion: fhirList.fhirVersion,
    homepage: abs(href('')),
    source: REPO_URL,
    license: { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
    attribution: 'Credit "openEHR & FHIR: who persists what" and link to the homepage.',
    verdicts: {
      openehr: 'Persist in openEHR; exchange as FHIR derived from it.',
      fhir: 'Persist in FHIR.',
      split: 'Part in openEHR, part in FHIR: see split and the resource page.',
      'not-applicable': 'Not data to persist.',
    },
    count: resources.length,
    resources: resources.map(({ info, entry }) => {
      const d = entry.data;
      return {
        name: d.name,
        group: info.group,
        category: info.category,
        verdict: d.verdict,
        status: d.status,
        basis: d.basis,
        test: d.test,
        split: d.split ?? null,
        summary: d.summary,
        lastReviewed: d.last_reviewed ? d.last_reviewed.toISOString().slice(0, 10) : null,
        page: abs(resourceHref(d.name)),
        fhirSpec: info.url,
        archetypes: (d.archetypes ?? []).map((id) => ({
          id,
          name: ckm[id]?.name ?? null,
          ckmStatus: ckm[id]?.status ?? null,
          url: `https://ckm.openehr.org/ckm/archetypes/${id}`,
        })),
        archetypesNote: d.archetypes_note ?? null,
        openehrReferences: (openehrRefs.get(d.name)?.required ?? []).map((b) => ({
          element: b.path,
          openehrTargets: b.openehrTargets,
          anyType: b.anyType,
        })),
        noOpenehrReferences: d.no_openehr_references ?? null,
      };
    }),
  };

  return new Response(JSON.stringify(body, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
