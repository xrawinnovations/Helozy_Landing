'use client';

import { Download } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { links } from '@/lib/links';

function currentSystem(): string | null {
  const ua = navigator.userAgent;
  // iPads also say "Macintosh" but have a touch screen.
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
  if (/iPhone/.test(ua)) return 'iPhone';
  if (/Android/.test(ua)) return 'Android';
  if (/Windows NT/.test(ua)) return 'Windows';
  if (/Macintosh/.test(ua)) return 'Mac';
  if (/CrOS/.test(ua)) return 'Chromebook';
  if (/Linux/.test(ua)) return 'Linux';
  return null;
}

const never = () => () => {};

/** Names the visitor's own system. The install page shows the right way to install for it. */
export function GetAppButton() {
  const system = useSyncExternalStore(never, currentSystem, () => null);
  return (
    <a href={links.install} className="btn btn--ghost">
      <Download size={18} aria-hidden /> Get the app{system && ` for ${system}`}
    </a>
  );
}
