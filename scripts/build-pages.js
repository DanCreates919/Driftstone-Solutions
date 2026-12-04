#!/usr/bin/env node
// Writes static landing pages, the blog, and sitemap.xml. Vercel serves the HTML as-is.

const fs = require('fs');
const path = require('path');
const { SITE, renderPage, renderBlogIndex, renderBlogPost } = require('./template');

const hubs = require('./content/hubs');
const lines = require('./content/lines');
const linesMore = require('./content/lines-more');
const industries = require('./content/industries');
const industriesMore = require('./content/industries-more');
const posts = require('./content/posts');

const pages = [...hubs, ...lines, ...linesMore, ...industries, ...industriesMore];

const root = path.join(__dirname, '..');
const lastmod = '2026-12-04';

function fail(message) {
  console.error(message);
  console.error('See the publishing notes at the top of scripts/content/posts.js.');
  process.exit(1);
}

function publishedPosts(list) {
  const slugs = new Set();
  const published = [];
  for (const post of list) {
    if (!post || !post.slug) fail('A blog entry is missing a slug.');
    if (slugs.has(post.slug)) fail('Duplicate blog slug: ' + post.slug);
    slugs.add(post.slug);
    if (post.draft) continue;
    const missing = [];
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) missing.push('a lowercase slug');
    if (!post.title) missing.push('title');
    if (!post.description) missing.push('description');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date || '')) missing.push('date as YYYY-MM-DD');
    if (!post.excerpt) missing.push('excerpt');
    if (!post.sections || !post.sections.length) missing.push('at least one section');
    if (!post.sources || !post.sources.length) missing.push('at least one source');
    if (post.description && (post.description.length < 110 || post.description.length > 170)) {
      missing.push('a description of 110–170 characters (now ' + post.description.length + ')');
    }
    if (missing.length) fail('Published post "' + post.slug + '" needs ' + missing.join(', ') + '.');
    published.push(post);
  }
  return published;
}

const published = publishedPosts(posts);

for (const page of pages) {
  if (!page.url) page.url = SITE + page.path;
  const html = renderPage(page, pages);
  const out = path.join(root, page.path.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', path.relative(root, out));
}

const blogDir = path.join(root, 'blog');
fs.mkdirSync(blogDir, { recursive: true });
const keep = new Set(published.map((post) => post.slug));
for (const name of fs.readdirSync(blogDir)) {
  const full = path.join(blogDir, name);
  if (fs.statSync(full).isDirectory() && !keep.has(name)) {
    fs.rmSync(full, { recursive: true, force: true });
    console.log('removed unpublished post directory', name);
  }
}

fs.writeFileSync(path.join(blogDir, 'index.html'), renderBlogIndex(published, pages));
console.log('wrote blog/index.html');
for (const post of published) {
  const dir = path.join(blogDir, post.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderBlogPost(post, pages));
  console.log('wrote', path.join('blog', post.slug, 'index.html'));
}

const postUrls = published
  .slice()
  .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  .map((post) => SITE + '/blog/' + post.slug);

const extra = [
  SITE + '/',
  SITE + '/blog',
  ...postUrls,
  ...pages.map((page) => page.url),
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
console.log('wrote sitemap.xml (' + extra.length + ' urls, ' + published.length + ' posts)');
