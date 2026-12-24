/** The web app lives on its own subdomain; the marketing site only links to it. */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.helozy.com';

export const links = {
  signIn: `${APP_URL}/login`,
  getStarted: APP_URL,
  /** Must be on the app's own address: a browser only installs the site it is on. */
  install: `${APP_URL}/install`,
  privacy: `${APP_URL}/privacy`,
  terms: `${APP_URL}/terms`,
};
