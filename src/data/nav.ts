import type { ImageMetadata } from 'astro';
import datacenter from '../assets/img/bf-datacenter.webp';
import exterior from '../assets/img/bf-exterior.webp';
import envelope from '../assets/img/bf-envelope.webp';
import interior from '../assets/img/bf-interior.webp';
import adaptive from '../assets/img/bf-adaptive.webp';
import operational from '../assets/img/bf-operational.webp';
import prefab from '../assets/img/bf-prefab.webp';

/**
 * Navigation + mega-menu data.
 * NOTE: step 5 moves the solution entries into the `solutions` content collection and this
 * list is then derived from it. Until then the 7 solutions are defined here.
 */
export interface NavSolution {
  slug: string;
  number: string; // "01".."04" for building systems, "S1".."S3" for services (menu label)
  title: string;
  short: string; // line under the title in the menu
  kind: 'group' | 'service';
  feat: { kicker: string; text: string; cta: string; image: ImageMetadata };
}

export const solutions: NavSolution[] = [
  { slug: 'exterior-architectural-systems', number: '01', kind: 'group', title: 'Exterior Architectural Systems', short: 'Facades, panels, louvers',
    feat: { kicker: 'Building system', text: 'Facades, rainscreen, metal wall and roof panels, louvers and sunshades.', cta: 'Explore facades, panels, louvers', image: exterior } },
  { slug: 'envelope-performance-components', number: '02', kind: 'group', title: 'Envelope Performance Components', short: 'Barriers, joints, attachments',
    feat: { kicker: 'Building system', text: 'Air and water barriers, joints, flashing and attachments that keep a building protected and durable over time.', cta: 'Explore barriers, joints, attachments', image: envelope } },
  { slug: 'high-end-interior-finishes', number: '03', kind: 'group', title: 'High-End Interior Architectural Finishes', short: 'Ceilings, walls, acoustics',
    feat: { kicker: 'Building system', text: 'Specialty ceilings, wall systems, acoustic and architectural metal finishes.', cta: 'Explore ceilings, walls, acoustics', image: interior } },
  { slug: 'adaptive-technology-interiors', number: '04', kind: 'group', title: 'Adaptive Technology Interior Solutions', short: 'Raised floors, containment',
    feat: { kicker: 'Building system', text: 'Raised access floors, containment, modular walls and technology-ready interiors.', cta: 'Explore raised floors, containment', image: adaptive } },
  { slug: 'data-center-evolution', number: 'S1', kind: 'service', title: 'Data Center Evolution', short: 'Retrofit and expansion',
    feat: { kicker: 'Service', text: 'Rapid-response retrofit and expansion support for Day 2 infrastructure and continuing upgrades.', cta: 'Explore retrofit and expansion', image: datacenter } },
  { slug: 'operational-construction-support', number: 'S2', kind: 'service', title: 'Operational Construction Support', short: 'Managed jobsite equipment',
    feat: { kicker: 'Service', text: 'Managed jobsite equipment and facilities aligned with construction management.', cta: 'Explore managed jobsite equipment', image: operational } },
  { slug: 'prefabricated-modular-solutions', number: 'S3', kind: 'service', title: 'Prefabricated & Modular Solutions', short: 'Offsite and modular',
    feat: { kicker: 'Service', text: 'Specialty systems integration for offsite construction, focused on repeatability and QA/QC.', cta: 'Explore offsite and modular', image: prefab } },
];

/** Default card shown in the mega menu before any item is hovered. */
export const megaDefault = {
  href: '/data-center-evolution/',
  kicker: 'Data centers',
  text: 'New builds, Day 2 retrofit and expansion',
  cta: 'See data center support',
  image: datacenter,
};

export const href = (slug: string) => `/${slug}/`;

export const mainLinks = [
  { label: 'Data centers', href: '/data-center-evolution/' },
  { label: 'How we work', href: '/#how-we-work' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const footerCompany = [
  { label: 'About', href: '/about/' },
  { label: 'How we work', href: '/#how-we-work' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact and quotes', href: '/contact/' },
] as const;
