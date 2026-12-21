import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * FAQs. One YAML file, each entry scoped to the pages it shows on:
 * 'home' or a solution slug. The visible list and the FAQPage JSON-LD both read from here.
 * `scope` becomes reference('solutions') once the solutions collection exists (plan step 5).
 */
const faqs = defineCollection({
  loader: file('src/content/faqs/faqs.yaml'),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    scope: z.array(z.string()).min(1),
  }),
});

export const collections = { faqs };
