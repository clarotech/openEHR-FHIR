import { href } from './resources';
import { VERDICTS, VERDICT_LABEL } from './verdicts';
import { REFERENCES_LABEL } from './openehr-references';
import list from '../../data/fhir-r4-resources.json';
import pkg from '../../package.json';

export const REPO_URL = 'https://github.com/clarotech/openEHR-FHIR';
/** LinkedIn link in the footer. */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/richardkavanagh/';

/** New-issue link for the "Suggestion or comment" form; pass a page URL to fill in its Page field. */
export const suggestionHref = (page?: string | URL) =>
  `${REPO_URL}/issues/new?template=suggestion-or-comment.yml` + (page ? `&page=${encodeURIComponent(String(page))}` : '');

/** Site version, shown on the right of the title band. Set it in package.json. */
export const SITE_VERSION = pkg.version;

/**
 * GoatCounter site code (the CODE in CODE.goatcounter.com), read at build time from the GOATCOUNTER_CODE
 * environment variable. The deploy workflow sets it from the repository variable of the same name.
 * When it is not set, as in local builds, no analytics script is added.
 */
const goatcounterCode = (process.env.GOATCOUNTER_CODE ?? '').trim();
if (goatcounterCode && !/^[a-z0-9-]+$/i.test(goatcounterCode)) {
  throw new Error(`GOATCOUNTER_CODE should be just the site code, such as "mysite", not "${goatcounterCode}"`);
}
export const GOATCOUNTER_URL = goatcounterCode ? `https://${goatcounterCode}.goatcounter.com/count` : '';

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
      match: ['decision-test/', 'verdicts/', 'worked-example/', 'references/', 'composition-identity/', 'resource-identity/'],
      items: [
        { label: 'The decision test', href: href('decision-test/') },
        { label: 'The definition rule', href: href('decision-test/#definition-rule') },
        { label: 'What "operational data" means', href: href('decision-test/#operational-data') },
        'divider',
        { label: 'Verdicts explained', href: href('verdicts/') },
        { label: 'Split verdicts', href: href('verdicts/#split') },
        'divider',
        { label: REFERENCES_LABEL, href: href('references/') },
        { label: 'openEHR→FHIR references', href: href('references/openehr-to-fhir/') },
        { label: 'openEHR reference profile', href: href('references/profile/') },
        { label: 'Worked example: a diabetes review', href: href('worked-example/') },
        'divider',
        { label: 'Composition identity (openEHR)', href: href('composition-identity/') },
        { label: 'Resource identity (FHIR)', href: href('resource-identity/') },
      ],
    },
    {
      label: 'R4 resources',
      match: ['r4/'],
      items: [
        { label: 'Resource index', href: href('r4/') },
        { label: 'A–Z list', href: href('r4/?view=alphabetical') },
        { label: 'Allocation dashboard', href: href('r4/dashboard/') },
        { label: 'Verdicts as data (JSON)', href: href('r4/verdicts.json') },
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
        { label: REFERENCES_LABEL, href: href('r4/?references=yes') },
        { label: 'Still draft', href: href('r4/?status=draft') },
      ],
    },
    {
      label: 'Project',
      match: ['open-source/'],
      items: [
        { label: 'GitHub repository', href: href('open-source/') },
        { label: 'Make a suggestion or comment', href: suggestionHref(), external: true },
        { label: 'Challenge a verdict', href: `${REPO_URL}/issues/new?template=challenge-verdict.yml`, external: true },

      ],
    },
    {
      label: 'About',
      match: ['about/'],
      items: [
        { label: 'About', href: href('about/') },
        { label: 'Version History', href: href('about/version-history/') },
      ],
    },
  ];
}
