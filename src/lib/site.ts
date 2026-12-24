/**
 * Facts about the marketing site that search engines and link previews read: the canonical
 * address, the name and the short description. One place, so metadata, the sitemap and the
 * structured data never disagree.
 */
export const site = {
  /** Canonical origin. helozy.com redirects here (Vercel), so every URL we publish uses www. */
  url: 'https://www.helozy.com',
  name: 'HeloZy',
  title: 'HeloZy: the online classroom for tutors | Live classes, whiteboard, recordings',
  description:
    'Run your whole class from one link: live classes, a whiteboard you can write your tute on, private recordings, files and automatic reminders.',
  /** Shorter line for share cards, where the title already says what HeloZy is. */
  shareDescription:
    'Live classes, a whiteboard you can write your tute on, private recordings and automatic reminders. One link for your whole class.',
  logo: '/helozy-icon-512.png',
  /**
   * Where tutors ask about the Custom plan. Empty until the owner gives an address: the button on
   * /pricing then leads to the app like the others.
   */
  contactEmail: '',
  /** Google Analytics 4 measurement ID (public, not a secret). Loads only after cookie consent. */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? 'G-2Y3NSPJP31',
};
