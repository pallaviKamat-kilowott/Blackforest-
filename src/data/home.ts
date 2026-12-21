import type { ImageMetadata } from 'astro';
import exterior from '../assets/img/bf-exterior.webp';
import envelope from '../assets/img/bf-envelope.webp';
import interior from '../assets/img/bf-interior.webp';
import adaptive from '../assets/img/bf-adaptive.webp';
import datacenter from '../assets/img/bf-datacenter.webp';
import operational from '../assets/img/bf-operational.webp';
import prefab from '../assets/img/bf-prefab.webp';
import heroCrane from '../assets/img/hero-crane.webp';
import plans from '../assets/img/plans.webp';
import stepSubmittals from '../assets/img/step-submittals.webp';
import stepDelivery from '../assets/img/step-delivery.webp';
import stepInstall from '../assets/img/step-install.webp';
import steelFrame from '../assets/img/steel-frame.webp';
import posterAerial from '../assets/img/hero-aerial-poster.webp';
import posterInterior from '../assets/img/hero-interior-3d-poster.webp';
import posterServers from '../assets/img/hero-servers-poster.webp';
import posterHouse from '../assets/img/vx-house-poster.webp';

/** Page copy for the home page. Contact facts live in src/config/site.ts, never here. */

export const hero = {
  pill: 'Specialty supply for data centers and mission-critical builds',
  micro: 'Reply within one business day',
  spec: { label: 'Stock held in', value: 'Columbus, Ohio' },
  lede: 'We plan, source and deliver specialized building systems, plus managed jobsite equipment, data center retrofits and prefab assemblies, for teams who cannot afford a late package.',
  slides: [
    { label: 'Exterior systems', headline: ['Critical materials.', 'On site, on schedule.'], seconds: 10, video: '/video/hero-aerial.mp4', poster: posterAerial },
    { label: 'Interior finishes', headline: ['Premium interiors.', 'Finished to spec.'], seconds: 9, video: '/video/hero-interior-3d.mp4', poster: posterInterior },
    { label: 'Prefab and modular', headline: ['Built offsite.', 'Ready to install.'], seconds: 12, video: '/video/hero-servers.mp4', poster: posterServers },
  ],
};

export const supply = {
  eyebrow: 'What we supply',
  heading: 'Four building system groups.<br /><span>Specified, sourced and delivered.</span>',
  cards: [
    { slug: 'exterior-architectural-systems', number: '01', title: 'Exterior Architectural Systems', text: 'Facades, rainscreen, metal wall and roof panels, louvers and sunshades.', image: exterior, alt: 'Commercial building with metal and wood-look facade panels',
      icon: '<path d="M4 28V8l12-4 12 4v20"/><path d="M4 28h24M10 12v12M16 10v14M22 12v12"/>' },
    { slug: 'envelope-performance-components', number: '02', title: 'Envelope Performance Components', text: 'Air and water barriers, joints, flashing and attachments that keep a building protected and durable over time.', image: envelope, alt: 'Building envelope with louvers and an overhead door',
      icon: '<path d="M16 4l11 5v7c0 6.5-4.7 10.8-11 12-6.3-1.2-11-5.5-11-12V9z"/><path d="M11 16l4 4 7-8"/>' },
    { slug: 'high-end-interior-finishes', number: '03', title: 'High-End Interior Architectural Finishes', text: 'Specialty ceilings, wall systems, acoustic and architectural metal finishes.', image: interior, alt: 'Office interior with a wood slat ceiling',
      icon: '<rect x="5" y="5" width="22" height="22" rx="2"/><path d="M5 12h22M12 12v15M20 12v15"/>' },
    { slug: 'adaptive-technology-interiors', number: '04', title: 'Adaptive Technology Interior Solutions', text: 'Raised access floors, containment, modular walls and technology-ready interiors.', image: adaptive, alt: 'Technology space with a raised access floor and server racks',
      icon: '<rect x="7" y="7" width="18" height="18" rx="2"/><rect x="12" y="12" width="8" height="8"/><path d="M12 3v4M20 3v4M12 25v4M20 25v4M3 12h4M3 20h4M25 12h4M25 20h4"/>' },
  ],
  manufacturersLabel: 'Manufacturers we supply include',
  manufacturers: ['ATAS International', 'Central States', 'CENTRIA', 'S-5!'],
};

export const services = {
  eyebrow: 'Services beyond supply',
  heading: 'Three services that keep<br />the job moving.',
  lede: 'Materials are only half the schedule. We also run the equipment on site, turn data center upgrades around fast and prepare systems for offsite builds.',
  items: [
    { slug: 'data-center-evolution', number: 'S1', kind: 'Data Center Evolution', title: 'Fast data center retrofit and expansion', image: datacenter, alt: 'Data center hall with rows of server racks',
      text: 'Rapid-response sourcing for Day 2 upgrades and phased expansions, planned around live-facility access.',
      points: ['Expansion projects', 'Day 2 retrofits', 'Critical stock programs'] },
    { slug: 'operational-construction-support', number: 'S2', kind: 'Operational Construction Support', title: 'Managed jobsite equipment', image: operational, alt: 'Telehandler and lifts on a construction site',
      text: 'Lifts, handling equipment and site facilities scheduled to the work, with one contact from delivery to off-rent.',
      points: ['Lifts and material handling', 'Site facilities', 'Equipment coordination'] },
    { slug: 'prefabricated-modular-solutions', number: 'S3', kind: 'Prefabricated & Modular Solutions', title: 'Prefab and modular systems built offsite', image: prefab, alt: 'Modular building unit under construction inside a factory',
      text: 'Building systems kitted and integrated for offsite assembly, with repeatable QA/QC on every module.',
      points: ['Kitted systems', 'Panelized envelope', 'Interior packages'] },
  ],
};

export const scrollVideo = {
  src: '/video/vx-house.mp4',
  poster: posterHouse,
  lines: [['Supply', 'planned', 'around', 'the', 'install', 'sequence,'], ['not', 'the', 'purchase', 'order.']],
};

export const why = {
  eyebrow: 'Why Blackforest',
  heading: 'A strategic partner, not another supplier.',
  lede: 'Planning, sourcing and support built around your schedule.',
  hero: { image: heroCrane, alt: 'Tower cranes over a building under construction at sunset', title: 'Critical packages, on schedule', text: 'Supply planned around the install sequence, not the purchase order.' },
  cards: [
    { title: 'Long-lead review', text: 'Spec risk flagged before you buy.', icon: '<path d="M4 3h9l4 4v14H4z"/><path d="M13 3v4h4M8 12h6M8 16h4"/>' },
    { title: 'Confirmed lead times', text: 'Dates and alternatives come with the quote.', icon: '<circle cx="11" cy="12" r="8"/><path d="M11 7.5V12l3 2"/>' },
    { title: 'Sequenced releases', text: 'Stock held in Columbus, released on cue.', icon: '<path d="M2 7h11v9H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.6"/><circle cx="16" cy="18" r="1.6"/>' },
    { title: 'Day 2 support', text: 'With you through install and closeout.', icon: '<path d="M11 3l7 3v5c0 4.5-3 8-7 9.5C7 19 4 15.5 4 11V6z"/><path d="M8 11.5l2 2 4-4.5"/>' },
  ],
};

export const how = {
  eyebrow: 'How we work',
  heading: 'Involved from <span class="nw">pre-construction</span> to closeout.',
  lede: 'Most delays start long before material is late. We step in early and stay until the last package is signed off.',
  steps: [
    { title: 'Pre-construction', text: 'We review specs, flag long-lead items and suggest alternatives early.', out: 'Spec and long-lead review', image: plans,
      icon: '<rect x="6" y="5" width="16" height="20" rx="2"/><path d="M11 3h6v4h-6zM10 15l3 3 5-6"/>' },
    { title: 'Procurement', text: 'Confirmed lead times, with production slots locked to your schedule.', out: 'Confirmed lead times', image: stepSubmittals,
      icon: '<path d="M5 22V9l9-5 9 5v13"/><path d="M5 22h18M10 22v-7h8v7M10 12h8"/>' },
    { title: 'Delivery', text: 'Stock held in Columbus and released in install sequence.', out: 'Sequenced releases', image: stepDelivery,
      icon: '<path d="M3 8h13v11H3zM16 12h5l3 4v3h-8"/><circle cx="8" cy="21" r="2"/><circle cx="20" cy="21" r="2"/>' },
    { title: 'Installation support', text: 'One team for site questions, changes and fast replacements.', out: 'One contact on site', image: stepInstall,
      icon: '<path d="M5 18a9 9 0 0 1 18 0"/><path d="M3 18h22v3H3zM14 9V6M11 10V7.5M17 10V7.5"/>' },
    { title: 'Closeout', text: 'Warranties, docs and attic stock in one handover, plus Day 2 support.', out: 'Docs and Day 2 support', image: steelFrame,
      icon: '<circle cx="10" cy="17" r="5"/><path d="M13.5 13.5L24 3M20 7l3 3M17 10l2 2"/>' },
  ],
};

export type { ImageMetadata };
