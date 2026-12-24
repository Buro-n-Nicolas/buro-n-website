// Zet elke route vooraf om naar gewone HTML, zodat Google alles kan lezen zonder JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const DOMAIN = 'https://www.buro-n.be';
const {render, metaFor, ROUTES} = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const inlineScripts = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const hashes = inlineScripts.map((s) => `'sha256-${crypto.createHash('sha256').update(s).digest('base64')}'`).join(' ');
const CSP = [
  "default-src 'self'",
  `script-src 'self' ${hashes}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://formspree.io",
  'frame-src https://calendar.google.com',
  "form-action 'self' mailto: https://formspree.io",
  "base-uri 'none'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const sitemap = [];
for (const route of ROUTES) {
  const m = metaFor(route);
  const url = route === '/404' ? DOMAIN + '/404' : DOMAIN + route;
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
    '<meta name="referrer" content="strict-origin-when-cross-origin" />',
    '<meta name="theme-color" content="#f7f4f1" />',
    m.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="nl_BE" />',
    '<meta property="og:site_name" content="Buro-N" />',
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${DOMAIN}${m.image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    ...m.jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
  const html = template
    .replace('<!--head-->', head)
    .replace('<!--route-->', route)
    .replace('<!--app-->', render(route));
  const out = route === '/404' ? path.join(dist, '404.html') : path.join(dist, route, 'index.html');
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, html);
  if (!m.noindex && route !== '/404') sitemap.push(`  <url><loc>${url}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`);
  console.log('ok', route);
}
// Oude adressen sturen door naar de nieuwe pagina's.
const MOVED = {
  '/architectuur/': '/projecten/',
  '/architectuur/werkwijze/': '/werkwijze/',
  '/architectuur/kleine-verbouwingen/': '/expertise/renovatie-en-regularisatie/',
  '/architectuur/advies-bij-aankoop/': '/expertise/advies-bij-aankoop/',
  '/architectuur/projecten/verbouwing-woonhuis/': '/projecten/verbouwing-eengezinswoning/',
  '/projecten/verbouwing-woonhuis/': '/projecten/verbouwing-eengezinswoning/',
  '/architectuur/projecten/dakuitbouw-rijwoning/': '/projecten/dakuitbouw-rijwoning/',
  '/architectuur/projecten/regularisatie-woning/': '/projecten/regularisatie-woning/',
  '/afspraak/': '/contact/',
};
for (const [from, to] of Object.entries(MOVED)) {
  const out = path.join(dist, from, 'index.html');
  fs.mkdirSync(path.dirname(out), {recursive: true});
  fs.writeFileSync(out, `<!doctype html><html lang="nl-BE"><head><meta charset="utf-8"><title>Verhuisd</title><meta name="robots" content="noindex"><link rel="canonical" href="${DOMAIN}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>Deze pagina is verhuisd naar <a href="${to}">${DOMAIN}${to}</a>.</p></body></html>\n`);
}
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /klantenzone/\nDisallow: /bron/\n\nSitemap: ${DOMAIN}/sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'CNAME'), 'www.buro-n.be');
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
