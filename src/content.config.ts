import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const titled = z.object({ title: z.string(), description: z.string() });

/**
 * One file per solution page (src/content/solutions/*.md), rendered by src/pages/[slug].astro.
 * Frontmatter holds the structured content; the markdown body is unused for now.
 * Cards for related solutions (title, image, summary) come from src/data/nav.ts until
 * that list is derived from this collection.
 */
const solutions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/solutions' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** 1 to 7. The eyebrow shows "S1".."S3" for services (kind: service). */
      number: z.number().int().min(1).max(7),
      kind: z.enum(['group', 'service']),
      seo: z.object({ title: z.string(), description: z.string() }),
      hero: z.object({ headline: z.string(), lede: z.string(), image: image(), imageAlt: z.string() }),
      included: z.object({ eyebrow: z.string().default('Systems we supply'), heading: z.string().default("What's included"), lede: z.string(), items: z.array(titled).min(1) }),
      why: z.object({ eyebrow: z.string(), heading: z.string().default('Why source it through Blackforest'), usesHeading: z.string().default('Where it is used'), uses: z.array(z.string()).min(1), points: z.array(titled).min(1) }),
      quote: z.object({ heading: z.string(), formName: z.string(), scopeValue: z.string() }),
      /** Slugs of related solutions. Not validated as references yet: not all 7 pages exist. */
      related: z.array(z.string()).min(1),
    }),
});

/** FAQs. `scope` is 'home' or a solution slug. The visible list and the FAQPage JSON-LD both read from here. */
const faqs = defineCollection({
  loader: file('src/content/faqs/faqs.yaml'),
  schema: z.object({ question: z.string(), answer: z.string(), scope: z.array(z.string()).min(1) }),
});

export const collections = { solutions, faqs };
