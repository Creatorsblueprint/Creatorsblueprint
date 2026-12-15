// Writes static HTML for public routes after `vite build` and the SSR build.
//   dist/index.html           -> "/" with rendered content
//   dist/legal/privacy.html   -> "/legal/privacy" (nginx: try_files $uri $uri.html)
//   dist/spa.html             -> empty app shell for every other path
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { getSeo, PRERENDER_ROUTES } from '../src/seo.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`index.html is missing <meta ${attr}="${key}">`);
  return html.replace(re, `$1${escapeAttr(value)}$2`);
}

function applyHead(html, seo) {
  html = html.replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${seo.lang}" dir="${seo.dir}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(seo.title)}</title>`);
  html = setMeta(html, 'name', 'title', seo.title);
  html = setMeta(html, 'name', 'description', seo.description);
  html = setMeta(html, 'name', 'robots', seo.robots);
  html = setMeta(html, 'property', 'og:title', seo.title);
  html = setMeta(html, 'property', 'og:description', seo.description);
  html = setMeta(html, 'name', 'twitter:title', seo.title);
  html = setMeta(html, 'name', 'twitter:description', seo.description);
  html = setMeta(html, 'property', 'og:locale', seo.ogLocale);
  html = seo.ogLocaleAlternate
    ? setMeta(html, 'property', 'og:locale:alternate', seo.ogLocaleAlternate)
    : html.replace(/\s*<meta property="og:locale:alternate" content="[^"]*" \/>/, '');
  if (seo.alternates.length) {
    const links = seo.alternates
      .map((a) => `\n  <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
      .join('');
    html = html.replace(/(<link rel="canonical" href="[^"]*" \/>)/, `$1${links}`);
  }
  if (seo.canonicalUrl) {
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${seo.canonicalUrl}$2`);
    html = setMeta(html, 'property', 'og:url', seo.canonicalUrl);
    html = setMeta(html, 'name', 'twitter:url', seo.canonicalUrl);
  } else {
    html = html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '');
  }
  return html;
}

// Client-only shell for paths that are not pre-rendered (admin, waitlist, unknown URLs).
// It is noindex with no canonical or hreflang, so unknown URLs that fall back to it are
// never indexed as copies of the homepage. Every indexable page has its own file above.
fs.writeFileSync(
  path.join(dist, 'spa.html'),
  setMeta(template, 'name', 'robots', 'noindex, follow')
    .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
    .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, ''),
);

for (const route of PRERENDER_ROUTES) {
  const body = await render(route);
  if (!body || body.length < 200) throw new Error(`Pre-render of ${route} produced no content`);
  const html = applyHead(template, getSeo(route)).replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered-path="${route}">${body}</div>`,
  );
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), html);
  console.log(`prerendered ${route.padEnd(16)} -> dist/${file} (${Math.round(html.length / 1024)} KB)`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
