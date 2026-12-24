'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { links } from '@/lib/links';
import { show } from '@/lib/sections';
import { MagneticLink } from './MagneticLink';

type NavItem = { href: string; label: string; on?: boolean; page?: boolean };

/** `page` items are real pages (not home-page anchors), so `base` is not put in front of them. */
const navItems = (showGuides: boolean): NavItem[] =>
  [
    { href: '#features', label: 'Features' },
    { href: '#whiteboard', label: 'Whiteboard', on: show.whiteboard },
    { href: '/guides', label: 'Guides', on: showGuides, page: true },
    { href: '#how', label: 'How it works' },
    { href: '/pricing', label: 'Pricing', page: true },
    { href: '#safety', label: 'Safety', on: show.safety },
    { href: '#faq', label: 'FAQ', on: show.faq },
  ].filter((item) => item.on !== false);

type NavProps = {
  /** '' on the home page (in-page anchors); '/' on other pages so anchors go back to home. */
  base?: string;
  /** Show the Guides link: only once at least one guide is published. */
  showGuides?: boolean;
};

/** Floating glass pill. Turns solid after a little scroll; hides while scrolling down. */
export function Nav({ base = '', showGuides = false }: NavProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();
        el.classList.toggle('nav--scrolled', y > 80);
        el.classList.toggle('nav--hidden', self.direction === 1 && y > 700);
      },
    });
    gsap.matchMedia().add(MOTION_OK, () => {
      // The pill, not the header: the header's own transform is the hide-on-scroll.
      gsap.from(el.firstElementChild, {
        yPercent: -120,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        delay: 0.15,
      });
    });
  });

  return (
    <header ref={ref} className="nav">
      <nav className="nav__pill" aria-label="Main">
        <a href={base ? '/' : '#top'} className="nav__logo">
          <Image src="/helozy-logo-dark-bg.svg" alt="HeloZy" width={116} height={32} priority />
        </a>
        <ul className="nav__links">
          {navItems(showGuides).map((item) => (
            <li key={item.href}>
              <a href={item.page ? item.href : `${base}${item.href}`}>{item.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav__actions">
          <a className="nav__signin" href={links.signIn}>
            Sign in
          </a>
          <MagneticLink href={links.getStarted} className="btn btn--lime btn--sm">
            Get started
          </MagneticLink>
        </div>
      </nav>
    </header>
  );
}
