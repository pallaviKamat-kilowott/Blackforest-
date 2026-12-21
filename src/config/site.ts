/**
 * Single source of truth for site-wide facts. Never write these into pages or components.
 *
 * TODO(client): every contact value below is a PLACEHOLDER carried over from the
 * prototype (the 555 phone number, the quotes@ address, the street address, the
 * LinkedIn root URL). Replace with the client's real details before launch.
 * Tracked in PLAN.md > TODO list.
 */
export const site = {
  name: 'Blackforest Supply',
  nameParts: { first: 'Blackforest', second: 'Supply' },
  /** Production origin. Override with PUBLIC_SITE_URL. */
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://www.thebfsupply.com').replace(/\/$/, ''),
  tagline: 'Critical materials. On site, on schedule.',
  description:
    'Specialty building systems and supply planning for data centers and mission-critical construction. Critical stock held in Columbus, Ohio, with support from pre-construction to closeout.',

  // TODO(client): replace placeholders
  phone: { display: '(614) 555-0142', href: 'tel:+16145550142', e164: '+1-614-555-0142' },
  email: 'quotes@thebfsupply.com',
  address: {
    street: '1650 Watermark Dr',
    city: 'Columbus',
    region: 'OH',
    postalCode: '43215',
    country: 'US',
  },
  social: { linkedin: 'https://www.linkedin.com/' },

  builtBy: 'iGrow',
  /** TODO: create public/og-default.jpg (1200x630). Tracked in PLAN.md. */
  ogImage: '/og-default.jpg',
  legalNote:
    'Product information on this website is general guidance. Specifications, finishes, lead times and warranties are set by each manufacturer and confirmed with every quote. ATAS, Central States, CENTRIA and S-5! are trademarks of their respective owners.',
} as const;

export const noindex = import.meta.env.PUBLIC_NOINDEX === 'true';
