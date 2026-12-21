/** Copy for the About page. Site-wide facts (phone, address) live in src/config/site.ts, not here. */
import team from '../assets/img/team-onsite.webp';
import columbus from '../assets/img/hero-columbus.webp';

export const about = {
  seo: {
    title: 'About Blackforest Supply | Strategic Supply Partner for Mission-Critical Construction',
    description:
      'Blackforest Supply is a Columbus, Ohio specialty construction supplier and strategic partner for data centers and mission-critical projects, from pre-construction through closeout.',
  },
  hero: {
    eyebrow: 'About Blackforest Supply',
    headline: 'We exist so the critical package is never the reason a project slips.',
    lede: 'Blackforest Supply is a specialty construction supplier based in Columbus, Ohio. We work with contractors and owners on data centers and other mission-critical projects, as a supply partner rather than a vendor.',
    cta: { label: 'Talk to our team', href: '/contact/' },
    image: team,
    imageAlt: 'Blackforest Supply team reviewing work on a jobsite',
  },
  story: {
    eyebrow: 'Our approach',
    text: 'Most suppliers wait for a purchase order. We start earlier, reviewing the spec for long-lead risk, holding critical stock and planning releases around the install sequence. Then we stay involved until closeout.',
  },
  values: {
    eyebrow: 'Values',
    heading: 'What we stand for',
    items: [
      { title: 'Specialized solutions', description: 'Building systems for the complex parts of a project, not commodity materials.' },
      { title: 'Long-term partnerships', description: 'We measure success by the second and third project with the same team.' },
      { title: 'Operational reliability', description: 'Critical stock on hand and a plan for every long-lead item.' },
      { title: 'Technical guidance', description: 'Practical advice on specifications, alternatives and installation details.' },
    ],
  },
  where: {
    eyebrow: 'Where we work',
    heading: 'Based in Columbus. Working wherever the project is.',
    lede: 'Columbus sits within a day of much of the Midwest data center market. We support projects across Ohio and the region, and nationally for data center and mission-critical work.',
    ticks: [
      'Critical stock held in Columbus for fast release',
      'Data center, healthcare, commercial and industrial projects',
      'Pre-construction through closeout',
    ],
    image: columbus,
    imageAlt: 'Columbus, Ohio skyline',
  },
  cta: {
    heading: 'Starting a mission-critical<br>project?',
    lede: 'Tell us about it early. The sooner we see the spec, the more schedule risk we can take out.',
  },
};
