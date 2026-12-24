import { links } from './links';
import { site } from './site';

/**
 * The packages on /pricing. Agreed in docs/PRICING_AND_BETA_PLAN.md, section 0a: change them
 * there first, and keep these the same as the limits the app applies.
 */
export type Plan = {
  name: string;
  price: string;
  /** Printed small beside the price. */
  per?: string;
  /** One line under the price. */
  note: string;
  who: string;
  cta: { label: string; href: string };
  featured?: boolean;
  /** One entry per row of `planRows`; false = not in this plan. */
  values: (string | boolean)[];
};

/** The same rows, in the same order, on every card, so plans compare across. */
export const planRows = [
  'Class length',
  'Recording a month',
  'People per class',
  'Classes',
  'Live classes at once',
  'Attendance',
  'Reminders',
  'Video editing',
  'Video download',
  'Recordings kept',
  'Class file storage',
  'Support',
];

export const plans: Plan[] = [
  {
    name: 'Free',
    price: '$0',
    note: 'No card needed',
    who: 'For tutors starting to teach online.',
    cta: { label: 'Get started', href: links.getStarted },
    values: ['4 hours', '10 hours', 'Up to 50', '5', '1', false, false, false, false, '30 days', '2 GB', 'Help pages'],
  },
  {
    name: 'Pro',
    price: '$15',
    per: 'a month',
    note: 'Or $150 a year: two months free',
    who: 'For tutors with regular weekly classes.',
    cta: { label: 'Get started', href: links.getStarted },
    featured: true,
    values: ['4 hours', '60 hours', 'Up to 150', 'No limit', '1', true, true, true, true, '12 months', '25 GB', 'Email'],
  },
  {
    name: 'Custom',
    price: '$29',
    per: 'a month and up',
    note: 'Priced on what you need',
    who: 'For large classes and tuition centres.',
    cta: site.contactEmail
      ? { label: 'Contact us', href: `mailto:${site.contactEmail}?subject=HeloZy%20Custom%20plan` }
      : { label: 'Get started', href: links.getStarted },
    values: ['You choose', 'You choose', '150 or more', 'No limit', 'You choose', true, true, true, true, 'You choose', 'You choose', 'Priority and setup help'],
  },
];
