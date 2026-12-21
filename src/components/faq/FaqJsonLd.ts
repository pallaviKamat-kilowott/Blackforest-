import { getCollection } from 'astro:content';

/** FAQPage structured data built from the same collection as the visible list, so they cannot drift. */
export async function faqJsonLd(scope: string) {
  const items = (await getCollection('faqs')).filter((f) => f.data.scope.includes(scope));
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.data.question, acceptedAnswer: { '@type': 'Answer', text: f.data.answer } })),
  };
}
