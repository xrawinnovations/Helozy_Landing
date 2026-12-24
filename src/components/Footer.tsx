import Image from 'next/image';
import { links } from '@/lib/links';
import { CookieSettingsLink } from './CookieConsent';
import { show } from '@/lib/sections';
import { site } from '@/lib/site';

/** `base` is '' on the home page and '/' elsewhere, so the section links go back to home. */
export function Footer({ base = '', showGuides = false }: { base?: string; showGuides?: boolean }) {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <Image src="/helozy-logo-dark-bg.svg" alt="HeloZy" width={116} height={32} />
        <p>The online classroom for tutors.</p>
      </div>
      <nav className="footer__links" aria-label="Footer">
        <a href={`${base}#features`}>Features</a>
        {show.whiteboard && <a href={`${base}#whiteboard`}>Whiteboard</a>}
        <a href={`${base}#recordings`}>Recordings</a>
        {show.faq && <a href={`${base}#faq`}>FAQ</a>}
        {showGuides && <a href="/guides">Guides</a>}
        <a href="/pricing">Pricing</a>
        <a href={links.signIn}>Sign in</a>
        <a href={links.install}>Desktop app</a>
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
        <a href={links.privacy}>Privacy</a>
        <a href={links.terms}>Terms</a>
        <CookieSettingsLink />
      </nav>
      <p className="footer__legal">© 2026 HeloZy</p>
    </footer>
  );
}
