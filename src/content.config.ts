import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { VERDICTS, STATUSES, BASES, TEST_ANSWERS, SPLIT_KINDS } from './lib/verdicts';

const testAnswer = z.enum(TEST_ANSWERS);

/**
 * One Markdown file per FHIR R4 resource.
 * The FHIR group, category, description and spec URL come from data/fhir-r4-resources.json,
 * so they are not repeated in front-matter.
 */
const r4Resources = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/r4/resources' }),
  schema: z
    .object({
      name: z.string(),
      verdict: z.enum(VERDICTS),
      status: z.enum(STATUSES),
      basis: z.enum(BASES),
      test: z.object({
        patient: testAnswer,
        record: testAnswer,
        meaning: testAnswer,
      }),
      split: z.enum(SPLIT_KINDS).optional(),
      summary: z.string().min(1),
      last_reviewed: z.coerce.date().nullable().optional(),
      /** Opt out of the FHIR->openEHR references tag, with the reason shown on the page. */
      no_openehr_references: z.string().min(1).optional(),
      /** Suggested openEHR archetypes (CKM ids), shown beneath "openEHR equivalent". Details in data/ckm-archetypes.json. */
      archetypes: z.array(z.string().regex(/^openEHR-EHR-[A-Z_]+\.[\w-]+\.v\d+$/)).min(1).optional(),
      /** A note shown with the suggested archetypes, or in place of them when none fits. */
      archetypes_note: z.string().min(1).optional(),
    })
    .strict(),
});

export const collections = { r4Resources };
