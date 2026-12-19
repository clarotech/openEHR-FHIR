import refs from '../../data/fhir-r4-references.json';
import type { Resource } from './resources';

/**
 * FHIR -> openEHR bindings.
 *
 * A resource persisted in FHIR (verdict FHIR, or the FHIR-persisted parts of a Split resource) needs
 * FHIR -> openEHR bindings when one of its Reference or canonical elements names, as a target, a
 * resource whose verdict is openEHR, or accepts any resource type. Those references can point at data
 * that lives in openEHR, so the implementation must be able to resolve them there.
 *
 * Computed from data/fhir-r4-references.json and the current verdicts, so it follows verdict changes.
 * A resource whose front matter sets no_bindings (a reason) is left out: its references don't need bindings.
 */

export const BINDING_LABEL = 'FHIR→openEHR bindings required';

export type RefElement = { path: string; kind: string; targets: string[] };
/** anyType: the element accepts any resource type, so it can point at openEHR data. */
export type BindingElement = RefElement & { openehrTargets: string[]; anyType: boolean };
export type Bindings = {
  /** Elements whose declared targets include an openEHR-verdict resource, or any resource type. */
  required: BindingElement[];
};

const SOURCE_VERDICTS = new Set(['fhir', 'split']);
const referenceData = refs.resources as Record<string, RefElement[]>;

export function computeBindings(resources: Resource[]): Map<string, Bindings> {
  const verdict = new Map(resources.map((r) => [r.info.name, r.entry.data.verdict]));
  const result = new Map<string, Bindings>();
  for (const r of resources) {
    const name = r.info.name;
    const b: Bindings = { required: [] };
    result.set(name, b);
    if (!SOURCE_VERDICTS.has(r.entry.data.verdict) || r.entry.data.no_bindings) continue;
    for (const el of referenceData[name] ?? []) {
      const openehrTargets = el.targets.filter((t) => verdict.get(t) === 'openehr');
      const anyType = el.targets.includes('Resource');
      if (openehrTargets.length || anyType) b.required.push({ ...el, openehrTargets, anyType });
    }
  }
  return result;
}

/** "Claim.diagnosis.diagnosis[x]" -> "diagnosis.diagnosis[x]" */
export const elementName = (path: string) => path.split('.').slice(1).join('.');
