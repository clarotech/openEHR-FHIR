// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { archetypesPlugin } from './src/lib/archetype-suggestions.mjs';

const base = process.env.BASE_PATH || '/';
// Redirect destinations are not prefixed with the base path automatically.
const withBase = (path) => `${base.replace(/\/$/, '')}${path}`;

// On GitHub Pages the site is served from /<repo>/. The deploy workflow sets
// SITE_URL and BASE_PATH from actions/configure-pages; locally both default to the root.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base,
  trailingSlash: 'always',
  // Keep whitespace as written: compression drops the space between a word and a link on the next source line.
  compressHTML: false,
  // Suggested openEHR archetypes, inserted beneath each resource page's "openEHR equivalent" heading.
  markdown: { processor: satteri({ hastPlugins: [archetypesPlugin] }) },
  // The FHIR→openEHR references pages used to live under /bindings/: keep old links working.
  redirects: {
    '/bindings': withBase('/references/'),
    '/bindings/profile': withBase('/references/profile/'),
    '/bindings/openehr-to-fhir': withBase('/references/openehr-to-fhir/'),
  },
});
