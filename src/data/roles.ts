import type { ImageMetadata } from 'astro';
import siteCrew from '../assets/img/site-crew.webp';
import roleOwner from '../assets/img/role-owner.webp';
import roleDc from '../assets/img/role-dc.webp';
import roleSub from '../assets/img/role-sub.webp';

export interface Role {
  /** Value sent as /contact/?role=... Matched against the Contact form's role options. */
  role: string;
  tab: string;
  tagline: string;
  kicker: string;
  headline: string;
  ticks: string[];
  image: ImageMetadata;
}

export const rolesSection = {
  eyebrow: 'Who we work with',
  heading: 'What we take off your plate.',
  lede: 'Pick your role. Each one gets a different kind of help.',
};

export const roles: Role[] = [
  { role: 'General contractor', tab: 'General contractor', tagline: 'Bid, buy and build on time', kicker: 'For the general contractor', headline: 'Fewer surprises on the critical path.', image: siteCrew,
    ticks: ['Long-lead items flagged at bid stage', 'Lead times confirmed with every quote', 'Releases matched to your install sequence', 'One contact from submittals to closeout'] },
  { role: 'Owner or developer', tab: 'Owner or developer', tagline: 'Protect the opening date', kicker: 'For the owner or developer', headline: 'A supply plan you can hold the schedule to.', image: roleOwner,
    ticks: ['Early input on specified products and alternatives', 'Critical stock held for your project', 'Visibility on long-lead risk before it costs you', 'Support that continues after turnover'] },
  { role: 'Data center operator', tab: 'Data center operator', tagline: 'Day 2 work in live halls', kicker: 'For the data center operator', headline: 'Upgrades that do not disrupt live operations.', image: roleDc,
    ticks: ['Rapid-response sourcing for Day 2 work', 'Deliveries planned around access windows', 'Containment, raised floor and envelope repairs', 'Repeatable specs across sites and phases'] },
  { role: 'Specialty subcontractor', tab: 'Specialty subcontractor', tagline: 'Crews that never wait', kicker: 'For the specialty subcontractor', headline: 'The right material in the right order.', image: roleSub,
    ticks: ['Complete packages with trim, fasteners and accessories', 'Sequenced releases so crews never wait', 'Fast replacements for damaged material', 'Technical help on attachments and details'] },
];
