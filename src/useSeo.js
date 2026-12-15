import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo } from './seo.js';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

// Keeps <title>, description, robots, canonical and social tags in step with
// the current route during client-side navigation.
export default function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);
    document.title = seo.title;
    setMeta('name', 'title', seo.title);
    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.robots);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('property', 'og:locale', seo.ogLocale);

    const localeAlt = document.head.querySelector('meta[property="og:locale:alternate"]');
    if (seo.ogLocaleAlternate) setMeta('property', 'og:locale:alternate', seo.ogLocaleAlternate);
    else if (localeAlt) localeAlt.remove();

    // hreflang links to the other language versions of this page
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    for (const alt of seo.alternates) {
      const el = document.createElement('link');
      el.setAttribute('rel', 'alternate');
      el.setAttribute('hreflang', alt.hreflang);
      el.setAttribute('href', alt.href);
      document.head.appendChild(el);
    }

    let link = document.head.querySelector('link[rel="canonical"]');
    if (seo.canonicalUrl) {
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', seo.canonicalUrl);
      setMeta('property', 'og:url', seo.canonicalUrl);
      setMeta('name', 'twitter:url', seo.canonicalUrl);
    } else if (link) {
      link.remove();
    }
  }, [pathname]);
}
