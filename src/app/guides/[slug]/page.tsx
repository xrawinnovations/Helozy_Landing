import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { getGuide, guides, publishedGuides } from '@/lib/guides';
import { links } from '@/lib/links';
import { site } from '@/lib/site';
import '../guides.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const path = `/guides/${guide.slug}`;
  const draft = guide.status !== 'published';
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: site.name,
      title: guide.title,
      description: guide.description,
      locale: 'en_GB',
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      // Setting openGraph here replaces the root one, so name the shared share image again.
      images: [{ url: '/opengraph-image.png', width: 1200, height: 630, alt: guide.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
      images: ['/opengraph-image.png'],
    },
    robots: draft ? { index: false, follow: false } : { index: true, follow: true },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const { Body } = guide;
  const url = `${site.url}/guides/${guide.slug}`;
  const draft = guide.status !== 'published';

  // Article, breadcrumbs and FAQ. The FAQ is rendered on the page below, so FAQPage is allowed.
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: guide.h1,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        inLanguage: 'en-GB',
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        author: guide.author
          ? { '@type': 'Person', name: guide.author.name, description: guide.author.bio }
          : { '@id': `${site.url}/#organization` },
        publisher: { '@id': `${site.url}/#organization` },
        image: `${site.url}/opengraph-image.png`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${site.url}/guides` },
          { '@type': 'ListItem', position: 3, name: guide.h1, item: url },
        ],
      },
      ...(guide.faq.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: guide.faq.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  const showGuides = publishedGuides.length > 0;

  return (
    <>
      <script
        type="application/ld+json"
        // Our own constants, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
      />
      <Nav base="/" showGuides={showGuides} />
      <main className="guide">
        {draft && (
          <aside className="guide__draft" aria-label="Draft notes">
            <strong>Draft: not public yet.</strong> Hidden from Google (noindex) and not linked from the site.
            {guide.checks && guide.checks.length > 0 && (
              <>
                <span> Before publishing:</span>
                <ul>
                  {guide.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        )}

        <nav className="guide__crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/guides">Guides</a>
        </nav>

        <header className="guide__head">
          <h1>{guide.h1}</h1>
          <p className="guide__meta">
            {guide.author ? `By ${guide.author.name} · ` : 'By the HeloZy team · '}
            <time dateTime={guide.dateModified}>Updated {formatDate(guide.dateModified)}</time>
          </p>
          <div className="guide__summary">
            <p>{guide.summary}</p>
          </div>
        </header>

        <article className="guide__body">
          <Body />
        </article>

        {guide.faq.length > 0 && (
          <section className="guide__faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Questions tutors ask</h2>
            {guide.faq.map((f) => (
              <div key={f.q} className="guide__qa">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {guide.author && (
          <aside className="guide__author">
            <strong>{guide.author.name}</strong>
            <p>{guide.author.bio}</p>
          </aside>
        )}

        <aside className="guide__cta">
          <h2>Teach your next class on HeloZy</h2>
          <p>Live classes, a whiteboard you can write your tute on, private recordings and reminders. One link.</p>
          <a className="btn btn--lime" href={links.getStarted}>
            Join the free beta <span aria-hidden="true">→</span>
          </a>
        </aside>
      </main>
      <Footer base="/" showGuides={showGuides} />
    </>
  );
}
