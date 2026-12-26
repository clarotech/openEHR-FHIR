// Markdown (Sätteri hast) plugin: on a resource page, inserts the suggested openEHR archetypes (front-matter `archetypes` and
// `archetypes_note`) directly beneath the "openEHR equivalent" heading. Names and CKM statuses come from
// data/ckm-archetypes.json, refreshed with `npm run fetch:ckm`, so the build never calls the CKM.

import { readFileSync } from 'node:fs';

const ckm = JSON.parse(readFileSync(new URL('../../data/ckm-archetypes.json', import.meta.url), 'utf8')).archetypes;

const CKM_URL = 'https://ckm.openehr.org/ckm/archetypes/';
const STATUS = {
  PUBLISHED: ['Published', 'published'],
  DRAFT: ['Draft', 'draft'],
  REASSESS_DRAFT: ['Draft', 'draft'],
  TEAMREVIEW: ['In review', 'draft'],
  REASSESS_TEAMREVIEW: ['In review', 'draft'],
  REVIEWSUSPENDED: ['Review suspended', 'draft'],
  INITIAL: ['Initial', 'draft'],
};

const text = (value) => ({ type: 'text', value });
const el = (tagName, properties, ...children) => ({
  type: 'element',
  tagName,
  properties: properties ?? {},
  children: children.flat().map((c) => (typeof c === 'string' ? text(c) : c)),
});
const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''));

function suggestions(ids, note) {
  const items = ids.map((id) => {
    const a = ckm[id];
    const [label, kind] = STATUS[a?.status] ?? ['Unknown', 'draft'];
    return el(
      'li',
      null,
      el('a', { href: CKM_URL + id, target: '_blank', rel: 'noopener noreferrer' },
        a?.name ?? id,
        el('span', { className: ['visually-hidden'] }, ' (opens in a new window)'),
      ),
      ' ',
      el('code', null, id.replace(/^openEHR-EHR-/, '')),
      ' ',
      el('span', { className: ['ckm-status', `ckm-${kind}`], title: `Status in the CKM: ${label}` }, label),
    );
  });
  return el(
    'aside',
    { className: ['archetypes'], ariaLabel: 'Suggested openEHR archetypes' },
    el('p', { className: ['archetypes-title'] }, el('strong', null, 'Suggested archetypes')),
    ids.length
      ? el('p', { className: ['archetypes-caveat'] },
          'These are suggestions only: a starting point from the ',
          el('a', { href: 'https://ckm.openehr.org/ckm/', target: '_blank', rel: 'noopener noreferrer' },
            'openEHR Clinical Knowledge Manager (CKM)',
            el('span', { className: ['visually-hidden'] }, ' (opens in a new window)'),
          ),
          ', not a definitive mapping. Check them against your own templates and requirements.',
        )
      : [],
    ids.length ? el('ul', null, items) : [],
    note ? el('p', { className: ['archetypes-note'] }, note) : [],
  );
}

/** Sätteri hast plugin, for `markdown.processor: satteri({ hastPlugins: [archetypesPlugin] })`. */
export const archetypesPlugin = {
  name: 'archetype-suggestions',
  element: {
    filter: ['h2'],
    visit(node, ctx) {
      if (textOf(node).trim() !== 'openEHR equivalent') return;
      const fm = ctx.data?.astro?.frontmatter ?? {};
      const ids = fm.archetypes ?? [];
      if (!ids.length && !fm.archetypes_note) return;
      ctx.insertAfter(node, suggestions(ids, fm.archetypes_note));
    },
  },
};
