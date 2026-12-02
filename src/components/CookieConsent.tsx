'use client';

import { useEffect, useState } from 'react';
import { OPEN_CONSENT_EVENT, loadAnalytics, readConsent, saveConsent, track } from '@/lib/analytics';
import { links } from '@/lib/links';

/**
 * Cookie banner: Accept and Reject are equal in size and weight (ICO guidance). Analytics loads
 * only after Accept. Also counts clicks on "Join the free beta" as a GA4 event once consented.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const consent = readConsent();
    if (consent === 'granted') loadAnalytics();
    if (consent === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);

    // Every "Join the free beta" button links to the app's home; count those clicks.
    const appHome = new URL(links.getStarted).href;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || a.href !== appHome) return;
      const where = a.closest('section[id], nav, footer');
      track('join_beta_click', {
        location: where?.id || where?.tagName.toLowerCase() || 'page',
      });
    };
    document.addEventListener('click', onClick);

    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
      document.removeEventListener('click', onClick);
    };
  }, []);

  if (!open) return null;

  const choose = (value: 'granted' | 'denied') => {
    saveConsent(value);
    setOpen(false);
  };

  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Cookie choice">
      <p>
        Can we use analytics cookies? They show us which pages help tutors, through Google
        Analytics. Nothing loads unless you say yes. <a href={links.privacy}>Privacy</a>
      </p>
      <div className="consent__actions">
        <button type="button" className="btn btn--sm btn--ghost" onClick={() => choose('denied')}>
          Reject
        </button>
        <button type="button" className="btn btn--sm btn--lime" onClick={() => choose('granted')}>
          Accept
        </button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner so a visitor can change their choice. */
export function CookieSettingsLink() {
  return (
    <button
      type="button"
      className="footer__button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Cookie settings
    </button>
  );
}
