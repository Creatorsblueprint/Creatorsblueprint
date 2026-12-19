// Per-route SEO metadata. Used in the browser (useSeo) and at build time
// (scripts/prerender.mjs), so keep this file free of JSX and browser APIs.

export const SITE_URL = 'https://www.creatorsblueprint.io';

// Keep titles under ~60 characters and descriptions under ~155 so Google shows them in full.
const DEFAULT_TITLE = 'Creators Blueprint | Link in Bio & Creator Store for UAE Creators';
const DEFAULT_DESCRIPTION =
  'Creators Blueprint is the link in bio and creator store for UAE & GCC creators. Sell digital products and bookings, get paid via Stripe. Free plan available.';

// Lets Google show large image previews and full-length snippets.
const INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

// The homepage exists in English ("/") and Arabic ("/ar"). Each names the other
// as its translation (hreflang) so Google shows searchers the right language.
const HOME_ALTERNATES = [
  { hreflang: 'en', path: '/' },
  { hreflang: 'ar', path: '/ar' },
  { hreflang: 'x-default', path: '/' },
];

const HOME = {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  canonical: '/',
  robots: INDEX,
  alternates: HOME_ALTERNATES,
};

const HOME_AR = {
  title: 'Creators Blueprint | رابط البايو ومتجر رقمي لصناع المحتوى في الإمارات',
  description:
    'Creators Blueprint منصة رابط البايو والمتجر الرقمي لصناع المحتوى في الإمارات والخليج. بع منتجاتك الرقمية وحجوزاتك واستلم أرباحك عبر Stripe. خطة مجانية متاحة.',
  canonical: '/ar',
  robots: INDEX,
  lang: 'ar',
  alternates: HOME_ALTERNATES,
};

const ROUTES = {
  '/': HOME,
  '/ar': HOME_AR,
  // These render the homepage, so point search engines at the homepage.
  '/proof': HOME,
  '/pricing': HOME,
  '/legal/privacy': {
    title: 'Privacy Policy | Creators Blueprint',
    description:
      'How Creators Blueprint collects, uses and protects your personal data when you use our link in bio and creator store platform.',
    canonical: '/legal/privacy',
    robots: INDEX,
  },
  '/legal/terms': {
    title: 'Terms of Service | Creators Blueprint',
    description:
      'The terms that govern your use of Creators Blueprint, the link in bio and creator store platform for creators in the UAE and worldwide.',
    canonical: '/legal/terms',
    robots: INDEX,
  },
  '/event': {
    title: 'Hot & Hustle Creator Event in DIFC | Creators Blueprint',
    description:
      'Hot yoga, an ice bath and a money talk on monetizing your account: an intimate Creators Blueprint evening for creators at Yofit Studio, DIFC, Dubai.',
    canonical: '/event',
    robots: INDEX,
  },
  '/waitlist': {
    title: 'Join the Waitlist | Creators Blueprint',
    description: DEFAULT_DESCRIPTION,
    canonical: '/',
    robots: 'noindex, follow',
  },
};
ROUTES['/events'] = ROUTES['/event'];

const PRIVATE = {
  title: 'Creators Blueprint',
  description: DEFAULT_DESCRIPTION,
  canonical: null,
  robots: 'noindex, nofollow',
};

// Unknown paths fall back to the homepage component; keep them out of the index.
const NOT_FOUND = { ...HOME, canonical: null, alternates: null, robots: 'noindex, follow' };

const OG_LOCALE = { en: 'en_US', ar: 'ar_AE' };
const EN_HOME_PATHS = ['/', '/pricing', '/proof'];

// Language of a homepage URL ("en" or "ar"), or null for any other page.
export function langForPath(pathname) {
  const path = normalizePath(pathname);
  if (path === '/ar') return 'ar';
  if (EN_HOME_PATHS.includes(path)) return 'en';
  return null;
}

export function homePathFor(lang) {
  return lang === 'ar' ? '/ar' : '/';
}

const absolute = (path) => SITE_URL + (path === '/' ? '/' : path);

export function normalizePath(pathname) {
  const p = (pathname || '/').replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

export function getSeo(pathname) {
  const path = normalizePath(pathname);
  const meta = path.toLowerCase().includes('/admin') ? PRIVATE : ROUTES[path] || NOT_FOUND;
  const lang = meta.lang || 'en';
  // hreflang belongs only on the canonical URL itself (not on /pricing or /proof).
  const alternates = meta.alternates && path === meta.canonical
    ? meta.alternates.map((a) => ({ hreflang: a.hreflang, href: absolute(a.path) }))
    : [];
  return {
    ...meta,
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    ogLocale: OG_LOCALE[lang],
    ogLocaleAlternate: alternates.length ? OG_LOCALE[lang === 'ar' ? 'en' : 'ar'] : null,
    alternates,
    canonicalUrl: meta.canonical ? absolute(meta.canonical) : null,
  };
}

// Routes written to static HTML at build time.
export const PRERENDER_ROUTES = ['/', '/ar', '/legal/privacy', '/legal/terms', '/event'];
