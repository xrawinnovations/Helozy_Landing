/**
 * Google Analytics 4, loaded only after the visitor accepts analytics cookies (UK PECR/GDPR).
 * Before consent nothing from Google loads and no cookie is set.
 */
import { site } from './site';

export type Consent = 'granted' | 'denied';

const STORAGE_KEY = 'helozy-cookie-consent';
/** Fired on window to reopen the cookie banner (footer "Cookie settings" link). */
export const OPEN_CONSENT_EVENT = 'helozy:open-cookie-settings';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let loaded = false;

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Private mode or blocked storage: the choice lasts for this page view only.
  }
  if (value === 'granted') loadAnalytics();
  else disableAnalytics();
}

export function loadAnalytics() {
  if (!site.gaId || typeof window === 'undefined') return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${site.gaId}`] = false;
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer ?? [];
  // gtag must push the real `arguments` object, not an array: gtag.js ignores arrays.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', site.gaId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.gaId}`;
  document.head.appendChild(script);
}

/** Stops collection and removes the GA cookies when a visitor withdraws consent. */
function disableAnalytics() {
  if (!site.gaId) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${site.gaId}`] = true;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  for (const name of document.cookie.split(';').map((c) => (c.split('=')[0] ?? '').trim())) {
    if (!name.startsWith('_ga')) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }
  }
}

/** Sends a GA4 event; does nothing until analytics is loaded (no consent, no event). */
export function track(event: string, params: Record<string, string> = {}) {
  if (loaded && window.gtag) window.gtag('event', event, params);
}
