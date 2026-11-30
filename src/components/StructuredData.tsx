import { site } from '@/lib/site';

/**
 * JSON-LD that tells search engines and AI answers what HeloZy is. Only facts the page already
 * states: no prices, ratings or user numbers (claims rules in marketing/LANDING_PAGE_COPY.md).
 * Add FAQPage here only while the FAQ section is shown: Google wants the questions visible.
 */
export function StructuredData() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}${site.logo}`,
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        name: site.name,
        url: site.url,
        inLanguage: 'en-GB',
        publisher: { '@id': `${site.url}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${site.url}/#app`,
        name: site.name,
        url: site.url,
        description: site.description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web browser',
        publisher: { '@id': `${site.url}/#organization` },
        featureList: [
          'Live online classes from one link',
          'STEM whiteboard with equations and graph paper',
          'Write live on PDF tutes and past papers',
          'Private class recordings',
          'Automatic class reminders',
          'Low-bandwidth mode for slow connections',
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: the data is our own constants, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
