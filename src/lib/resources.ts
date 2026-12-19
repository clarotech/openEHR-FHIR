import { getCollection, type CollectionEntry } from 'astro:content';
import list from '../../data/fhir-r4-resources.json';

export type FhirResourceInfo = (typeof list.resources)[number];
export type ResourceEntry = CollectionEntry<'r4Resources'>;
export type Resource = { info: FhirResourceInfo; entry: ResourceEntry };

export const fhirList = list;

/** URL-safe slug for a resource name, e.g. "MedicationRequest" -> "medicationrequest" (matches the R4 spec). */
export const slugFor = (name: string) => name.toLowerCase();

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (path: string) => `${base}/${path.replace(/^\//, '')}`;
export const resourceHref = (name: string) => href(`r4/resources/${slugFor(name)}/`);

/** All resources in R4 resource-list order, joined to their pages. The build check guarantees a 1:1 match. */
export async function getResources(): Promise<Resource[]> {
  const entries = await getCollection('r4Resources');
  const byName = new Map(entries.map((e) => [e.data.name, e]));
  return list.resources.map((info) => {
    const entry = byName.get(info.name);
    if (!entry) throw new Error(`No page for FHIR resource ${info.name}`);
    return { info, entry };
  });
}

/** Group resources as the R4 resource list does: group -> category -> resources. */
export function groupResources(resources: Resource[]) {
  const groups: { group: string; categories: { category: string; resources: Resource[] }[] }[] = [];
  for (const r of resources) {
    let g = groups.find((x) => x.group === r.info.group);
    if (!g) groups.push((g = { group: r.info.group, categories: [] }));
    let c = g.categories.find((x) => x.category === r.info.category);
    if (!c) g.categories.push((c = { category: r.info.category, resources: [] }));
    c.resources.push(r);
  }
  return groups;
}
