import { href } from './resources';
import { VERDICTS, VERDICT_LABEL } from './verdicts';
import { BINDING_LABEL } from './bindings';
import list from '../../data/fhir-r4-resources.json';

export const REPO_URL = 'https://github.com/clarotech/openEHR-FHIR';

/** Anchor id for a FHIR group heading on the index page, e.g. "Foundation" -> "group-foundation". */
export const groupAnchor = (group: string) => `group-${group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export type MenuLink = { label: string; href: string; external?: boolean };
export type MenuItem =
  | { label: string; href: string; match: string[] }
  | { label: string; items: (MenuLink | 'divider')[]; match: string[] };

const groups = [...new Set(list.resources.map((r) => r.group))];

/** The menu bar. `match` lists path prefixes (relative to the base) that mark the item as current. */
export function menu(): MenuItem[] {
  return [
    { label: 'Home', href: href(''), match: [''] },
    {
      label: 'Guidance',
      match: ['decision-test/', 'verdicts/'],
      items: [
        { label: 'The decision test', href: href('decision-test/') },
        { label: 'The definition rule', href: href('decision-test/#definition-rule') },
        { label: 'What "operational data" means', href: href('decision-test/#operational-data') },
        'divider',
        { label: 'Verdicts explained', href: href('verdicts/') },
        { label: 'Split verdicts', href: href('verdicts/#split') },
        { label: BINDING_LABEL, href: href('verdicts/#bindings') },
      ],
    },
    {
      label: 'R4 resources',
      match: ['r4/'],
      items: [
        { label: 'Resource index', href: href('r4/') },
        { label: 'A–Z list', href: href('r4/?view=alphabetical') },
        'divider',
        ...groups.map((g) => ({ label: g, href: href(`r4/#${groupAnchor(g)}`) })),
      ],
    },
    {
      label: 'By verdict',
      match: [],
      items: [
        ...VERDICTS.map((v) => ({ label: VERDICT_LABEL[v], href: href(`r4/?verdict=${v}`) })),
        'divider',
        { label: BINDING_LABEL, href: href('r4/?binding=yes') },
        { label: 'Still draft', href: href('r4/?status=draft') },
      ],
    },
    {
      label: 'Project',
      match: [],
      items: [
        { label: 'GitHub repository', href: REPO_URL, external: true },
        { label: 'Challenge a verdict', href: `${REPO_URL}/issues/new?template=challenge-verdict.yml`, external: true },
        { label: 'Licence (CC BY 4.0)', href: 'https://creativecommons.org/licenses/by/4.0/', external: true },
      ],
    },
  ];
}
