import structures from '../../data/fhir-r4-structures.json';

/**
 * Builds the rows of a FHIR-style structure treeview from the frozen R4 StructureDefinition snapshots
 * (data/fhir-r4-structures.json). Rendering is in src/components/FhirTree.astro.
 */

type RawType = { code: string; targets?: string[] };
type RawElement = {
  path: string;
  min: number;
  max: string;
  short: string;
  definition?: string;
  types?: RawType[];
  contentReference?: string;
  modifier?: boolean;
  summary?: boolean;
  constrained?: boolean;
  constraints?: { key: string; kind: string; human: string }[];
  binding?: { strength: string; valueSet: string };
};
type RawStructure = { type: string; baseType: string; status: string; ancestors: string[]; elements: RawElement[] };

const data = structures.resources as Record<string, RawStructure>;

export type TreeIcon = 'resource' | 'element' | 'primitive' | 'datatype' | 'reference' | 'choice' | 'reuse';
export type Flag = { text: string; title: string; style: 'plain' | 'constraint' | 'normative' | 'trial-use' };

/**
 * A piece of the Type column: plain text, the name of a resource that a Reference/canonical targets,
 * or `any` for a target of "Resource" (any resource type).
 */
export type TypePart = { text: string; target?: string; any?: boolean };

export type TreeRow = {
  /** Unique within the tree; descendants' ids start with `${id}.` */
  id: string;
  depth: number;
  name: string;
  /** Full path, shown to screen readers and in the tooltip. */
  path: string;
  title: string;
  icon: TreeIcon;
  hasChildren: boolean;
  isLast: boolean;
  /**
   * For each column 0..depth-1: does a vertical line run down through this row in that column?
   * Columns 0..depth-2 belong to ancestors; column depth-1 is this row's own connector.
   */
  lines: boolean[];
  flags: Flag[];
  card: string;
  type: string;
  /** The type split into text and reference targets, so targets can be styled by verdict. */
  typeParts: TypePart[];
  description: string;
  /** When the description enumerates the bound codes ("male | female | other"), the codes and any trailing text. */
  codeList?: { codes: string[]; suffix: string };
  /** Terminology binding: the value set's name and the binding strength (Required, Extensible, ...). */
  binding?: { valueSet: string; strength: string };
  constraints: { key: string; text: string }[];
  ancestors?: string;
};

const CODE = /^[A-Za-z0-9._=-]+$/;
/**
 * Split a description that enumerates codes, such as "male | female | other | unknown", into the codes and any
 * trailing text: " +" (more codes), " - explanation" or " (note)". Returns undefined for any other description.
 */
function parseCodeList(text: string): { codes: string[]; suffix: string } | undefined {
  const parts = text.split(' | ');
  if (parts.length < 2) return undefined;
  const last = parts.pop()!.match(/^([A-Za-z0-9._=-]+)((?: \+| - .*| \(.*\))?)$/);
  if (!last || !parts.every((p) => CODE.test(p))) return undefined;
  return { codes: [...parts, last[1]], suffix: last[2] };
}

const STRENGTH: Record<string, string> = {
  required: 'Required',
  extensible: 'Extensible',
  preferred: 'Preferred',
  example: 'Example',
};

const isPrimitive = (code: string) => /^[a-z]/.test(code);
const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function iconFor(code: string): TreeIcon {
  if (code === 'BackboneElement' || code === 'Element') return 'element';
  if (code === 'Reference') return 'reference';
  if (isPrimitive(code)) return 'primitive';
  return 'datatype';
}

function typeText(t: RawType): string {
  return t.targets?.length ? `${t.code}(${t.targets.join(' | ')})` : t.code;
}

function typeParts(t: RawType): TypePart[] {
  if (!t.targets?.length) return [{ text: t.code }];
  const parts: TypePart[] = [{ text: `${t.code}(` }];
  t.targets.forEach((target, i) => {
    if (i > 0) parts.push({ text: ' | ' });
    // "Resource" means any resource type, so it is not a specific target.
    parts.push(target === 'Resource' ? { text: target, any: true } : { text: target, target });
  });
  parts.push({ text: ')' });
  return parts;
}

const joinParts = (lists: TypePart[][]): TypePart[] =>
  lists.flatMap((list, i) => (i > 0 ? [{ text: ' | ' }, ...list] : list));

type Node = { el: RawElement; name: string; id: string; children: Node[]; choiceType?: RawType };

export function hasStructure(resource: string): boolean {
  return resource in data;
}

export function buildTree(resource: string): TreeRow[] {
  const sd = data[resource];
  if (!sd) return [];

  // Build the hierarchy from element paths.
  const byPath = new Map<string, Node>();
  let root: Node | undefined;
  for (const el of sd.elements) {
    const parts = el.path.split('.');
    const node: Node = { el, name: parts[parts.length - 1], id: el.path, children: [] };
    byPath.set(el.path, node);
    if (parts.length === 1) root = node;
    else byPath.get(parts.slice(0, -1).join('.'))?.children.push(node);
  }
  if (!root) return [];

  // A choice element (value[x] with several types) gets one child row per type, as in the FHIR spec.
  for (const node of byPath.values()) {
    const types = node.el.types ?? [];
    if (node.name.endsWith('[x]') && types.length > 1) {
      const stem = node.name.slice(0, -3);
      node.children = types.map((t) => ({
        el: { path: `${node.el.path}`, min: 0, max: '', short: '' },
        name: `${stem}${capitalise(t.code)}`,
        id: `${node.id}.${t.code}`,
        children: [],
        choiceType: t,
      }));
    }
  }

  const rows: TreeRow[] = [];
  const walk = (node: Node, depth: number, isLast: boolean, ancestorLines: boolean[]) => {
    const el = node.el;
    const types = el.types ?? [];
    const isRoot = depth === 0;
    const isChoice = !node.choiceType && node.name.endsWith('[x]') && types.length > 1;

    let icon: TreeIcon;
    if (isRoot) icon = 'resource';
    else if (node.choiceType) icon = iconFor(node.choiceType.code);
    else if (el.contentReference) icon = 'reuse';
    else if (isChoice) icon = 'choice';
    else icon = iconFor(types[0]?.code ?? 'Element');

    const flags: Flag[] = [];
    if (isRoot) {
      if (sd.status === 'normative') flags.push({ text: 'N', title: 'Standards Status = Normative', style: 'normative' });
      else if (sd.status === 'trial-use') flags.push({ text: 'TU', title: 'Standards Status = Trial Use', style: 'trial-use' });
    } else if (!node.choiceType) {
      if (el.modifier) flags.push({ text: '?!', title: 'This element is a modifier element', style: 'plain' });
      if (el.summary) flags.push({ text: 'Σ', title: 'This element is included in summaries', style: 'plain' });
      if (el.constrained) flags.push({ text: 'C', title: 'This element has or is affected by some invariants', style: 'constraint' });
    }

    let parts: TypePart[] = [];
    if (isRoot) parts = [{ text: sd.baseType }];
    else if (node.choiceType) parts = typeParts(node.choiceType);
    else if (el.contentReference) parts = [{ text: `See ${el.contentReference.split('.').slice(1).join('.')}` }];
    else if (!isChoice) parts = joinParts(types.map(typeParts));
    const type = parts.map((p) => p.text).join('');

    const path = node.choiceType ? `${el.path.replace(/\[x\]$/, '')}${capitalise(node.choiceType.code)}` : el.path;
    rows.push({
      id: node.id,
      depth,
      name: node.name,
      path,
      title: node.choiceType ? `${path} : ${typeText(node.choiceType)}` : `${el.path} : ${el.definition ?? el.short}`,
      icon,
      hasChildren: node.children.length > 0,
      isLast,
      lines: isRoot ? [] : [...ancestorLines, !isLast],
      flags,
      card: node.choiceType ? '' : isRoot ? '' : `${el.min}..${el.max}`,
      type,
      typeParts: parts,
      description: el.short,
      codeList: el.binding ? parseCodeList(el.short) : undefined,
      binding: el.binding
        ? { valueSet: el.binding.valueSet, strength: STRENGTH[el.binding.strength] ?? el.binding.strength }
        : undefined,
      constraints: (el.constraints ?? []).map((c) => ({ key: c.key, text: `+ ${c.kind}: ${c.human}` })),
      ancestors: isRoot && sd.ancestors.length ? sd.ancestors.join(', ') : undefined,
    });

    const childLines = isRoot ? [] : [...ancestorLines, !isLast];
    node.children.forEach((child, i) => walk(child, depth + 1, i === node.children.length - 1, childLines));
  };
  walk(root, 0, true, []);
  return rows;
}
