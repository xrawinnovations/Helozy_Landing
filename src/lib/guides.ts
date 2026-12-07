import type { ComponentType } from 'react';
import AlPaperClass, { guide as alPaperClass } from '@/content/guides/online-al-paper-class';
import ZoomAlternative, { guide as zoomAlternative } from '@/content/guides/zoom-alternative-for-tutors';

export type GuideStatus = 'draft' | 'published';

export type GuideMeta = {
  slug: string;
  /** <title>: 60 characters or fewer. */
  title: string;
  /** Meta description: 140–160 characters. */
  description: string;
  /** The page's one H1. */
  h1: string;
  /** 40–60 word answer shown under the H1: the part AI answers quote. */
  summary: string;
  /** Market code from the SEO plan (LK, UK, US, AE, AU, NL). Drives the wording, not the URL. */
  market: string;
  /** Drafts build so they can be reviewed, but are noindex, unlinked and left out of the sitemap. */
  status: GuideStatus;
  /** ISO dates. */
  datePublished: string;
  dateModified: string;
  /** A named person with a bio. Until the owner names one, the guide stays a draft. */
  author?: { name: string; bio: string };
  faq: { q: string; a: string }[];
  /** What must be done before this guide can be published (claims to confirm, screenshots to add). */
  checks?: string[];
};

export type Guide = GuideMeta & { Body: ComponentType };

export const guides: Guide[] = [
  { ...alPaperClass, Body: AlPaperClass },
  { ...zoomAlternative, Body: ZoomAlternative },
];

export const publishedGuides = guides.filter((g) => g.status === 'published');

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
