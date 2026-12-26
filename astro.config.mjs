// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { archetypesPlugin } from './src/lib/archetype-suggestions.mjs';

// On GitHub Pages the site is served from /<repo>/. The deploy workflow sets
// SITE_URL and BASE_PATH from actions/configure-pages; locally both default to the root.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // Keep whitespace as written: compression drops the space between a word and a link on the next source line.
  compressHTML: false,
  // Suggested openEHR archetypes, inserted beneath each resource page's "openEHR equivalent" heading.
  markdown: { processor: satteri({ hastPlugins: [archetypesPlugin] }) },
});
