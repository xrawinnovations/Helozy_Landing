import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { Clock } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { guides, publishedGuides, type Guide } from '@/lib/guides';
import './guides.css';

// While no guide is published, keep the index out of Google: an empty list is a thin page.
const hasPublished = publishedGuides.length > 0;

export const metadata: Metadata = {
  title: 'Guides for online tutors | HeloZy',
  description:
    'Practical guides for maths and science tutors who teach online: paper classes, choosing a platform, keeping your class private and teaching on slow internet.',
  alternates: { canonical: '/guides' },
  robots: hasPublished ? { index: true, follow: true } : { index: false, follow: true },
};

type Cover = {
  /** Short title printed on the cover; the card's full title sits below it. */
  title: string;
  /** A screenshot from the guide's own folder in public/guides. */
  image?: string;
  tags: string[];
  tint: 'sky' | 'lavender' | 'lime' | 'mint' | 'peach';
};

/** Cover art for the cards. A guide without an entry gets a plain cover with its H1. */
const covers: Record<string, Cover> = {
  'online-al-paper-class': {
    title: 'Online A/L paper class',
    image: '/guides/online-al-paper-class/paper-on-board.webp',
    tags: ['Paper classes', 'A/L'],
    tint: 'sky',
  },
  'zoom-alternative-for-tutors': {
    title: 'Beyond the 40-minute limit',
    image: '/guides/zoom-alternative-for-tutors/class-page.webp',
    tags: ['Choosing a platform'],
    tint: 'lavender',
  },
};

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** Rough reading time from the guide's source file, at 220 words a minute. Runs at build time. */
function readMinutes(slug: string) {
  try {
    const source = readFileSync(path.join(process.cwd(), 'src/content/guides', `${slug}.tsx`), 'utf8');
    const words = source.replace(/<[^>]*>/g, ' ').match(/[A-Za-z’']{2,}/g)?.length ?? 0;
    return Math.max(1, Math.round(words / 220));
  } catch {
    return undefined;
  }
}

function initials(name: string) {
  return name
    .replace(/\./g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase())
    .slice(0, 2)
    .join('');
}

function GuideCard({ guide }: { guide: Guide }) {
  const cover = covers[guide.slug] ?? { title: guide.h1, tags: [guide.market], tint: 'sky' as const };
  const minutes = readMinutes(guide.slug);
  const author = guide.author?.name ?? 'HeloZy team';

  return (
    <li>
      <a href={`/guides/${guide.slug}`} className="gcard">
        <div className={`gcard__cover gcard__cover--${cover.tint}`} aria-hidden>
          <div className="gcard__cover-copy">
            <p className="gcard__cover-title">{cover.title}</p>
            <p className="gcard__brand">
              <img src="/helozy-icon-dark-bg.svg" alt="" width={22} height={22} /> HeloZy
            </p>
          </div>
          {cover.image && (
            <div className="gcard__shot">
              <img src={cover.image} alt="" loading="lazy" />
            </div>
          )}
        </div>

        <div className="gcard__body">
          <ul className="gcard__tags">
            {cover.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
            {guide.status !== 'published' && <li className="gcard__draft">Draft</li>}
          </ul>
          <h2 className="gcard__title">{guide.h1}</h2>
          <p className="gcard__desc">{guide.description}</p>

          <div className="gcard__foot">
            <span className="gcard__avatar" aria-hidden>
              {initials(author)}
            </span>
            <span className="gcard__byline">
              <strong>{author}</strong>
              <time dateTime={guide.datePublished}>{dateFormat.format(new Date(guide.datePublished))}</time>
            </span>
            {minutes && (
              <span className="gcard__time">
                <Clock size={14} aria-hidden /> {minutes} min
              </span>
            )}
          </div>
        </div>
      </a>
    </li>
  );
}

export default function GuidesIndex() {
  // Drafts are listed only in `pnpm dev`, so the owner can review them; never in the built site.
  const list = process.env.NODE_ENV === 'development' ? guides : publishedGuides;

  return (
    <>
      <Nav base="/" showGuides={hasPublished} />
      <main className="guide guide--index">
        <header className="guide__head">
          <h1>Guides for online tutors</h1>
          <p className="guide__intro">
            Practical, tutor-to-tutor guides for teaching maths and science online: from your first paper class to
            choosing the right platform.
          </p>
        </header>

        {list.length === 0 ? (
          <p className="guide__empty">The first guides are on their way.</p>
        ) : (
          <ul className="gcards">
            {list.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </ul>
        )}
      </main>
      <Footer base="/" showGuides={hasPublished} />
    </>
  );
}
