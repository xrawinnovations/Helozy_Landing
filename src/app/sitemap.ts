import type { MetadataRoute } from 'next';
import { publishedGuides } from '@/lib/guides';
import { site } from '@/lib/site';

// The site is a static export: build sitemap.xml once at build time.
export const dynamic = 'force-static';

/** Every public page. Guides join automatically when their status is 'published'; drafts never do. */
export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap[number] = {
    url: `${site.url}/`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1,
  };
  const pricing: MetadataRoute.Sitemap[number] = {
    url: `${site.url}/pricing`,
    changeFrequency: 'monthly',
    priority: 0.8,
  };
  if (publishedGuides.length === 0) return [home, pricing];

  const latest = publishedGuides.map((g) => g.dateModified).sort().at(-1);
  return [
    home,
    pricing,
    { url: `${site.url}/guides`, lastModified: latest, changeFrequency: 'weekly', priority: 0.8 },
    ...publishedGuides.map((g) => ({
      url: `${site.url}/guides/${g.slug}`,
      lastModified: g.dateModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
