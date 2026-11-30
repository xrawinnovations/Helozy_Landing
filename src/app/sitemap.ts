import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// The site is a static export: build sitemap.xml once at build time.
export const dynamic = 'force-static';

/** Add each new page (blog posts, feature pages) here when it ships. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
