#!/usr/bin/env node
// Writes static landing pages and sitemap.xml. Vercel serves the HTML as-is.

const fs = require('fs');
const path = require('path');
const { SITE, renderPage } = require('./template');

const hubs = require('./content/hubs');
const lines = require('./content/lines');
const linesMore = require('./content/lines-more');
const industries = require('./content/industries');
const industriesMore = require('./content/industries-more');

const pages = [...hubs, ...lines, ...linesMore, ...industries, ...industriesMore];

const root = path.join(__dirname, '..');
const lastmod = '2026-12-04';

for (const page of pages) {
  if (!page.url) page.url = SITE + page.path;
  const html = renderPage(page, pages);
  const out = path.join(root, page.path.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', path.relative(root, out));
}

const extra = [
  SITE + '/',
  ...pages.map((p) => p.url),
  SITE + '/privacy.html',
];

const body = extra
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml (' + extra.length + ' urls)');
