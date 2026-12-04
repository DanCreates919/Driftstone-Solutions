#!/usr/bin/env node
// Checks technical SEO and landing-page copy length. Exits 1 on failure.

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const SITE = 'https://driftstoneinsurance.com';

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === 'node_modules' || name === 'scripts' || name === '.git') continue;
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, acc);
    else if (name.endsWith('.html')) acc.push(full);
  }
  return acc;
}

function wordsFromHtml(fragment) {
  const text = fragment
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#?\w+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text ? text.split(' ').filter(Boolean) : [];
}

function metaBy(html, attrName, key) {
  const re = new RegExp('<meta\\b[^>]*\\b' + attrName + '=["\']' + key + '["\'][^>]*>', 'i');
  const tag = html.match(re);
  if (!tag) return '';
  const content = tag[0].match(/\bcontent="([^"]*)"/i);
  return content ? content[1] : '';
}

function attr(html, name) {
  const key = name.replace(/^name="|"$/g, '');
  return metaBy(html, 'name', key);
}

function prop(html, property) {
  return metaBy(html, 'property', property);
}

const files = walk(root);
const errors = [];
const titles = new Map();
const descriptions = new Map();
const expectedLanding = [];

for (const file of files) {
  const rel = path.relative(root, file);
  const html = fs.readFileSync(file, 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const description = attr(html, 'name="description"');
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/) || [])[1] || '';
  const h1s = html.match(/<h1[\s>]/g) || [];
  const label = rel;

  if (!title) errors.push(label + ': missing title');
  if (!description) errors.push(label + ': missing description');
  if (!canonical) errors.push(label + ': missing canonical');
  if (h1s.length !== 1) errors.push(label + ': expected 1 h1, found ' + h1s.length);

  if (titles.has(title)) errors.push(label + ': duplicate title with ' + titles.get(title));
  else titles.set(title, label);
  if (descriptions.has(description)) errors.push(label + ': duplicate description with ' + descriptions.get(description));
  else descriptions.set(description, label);

  if (description && (description.length < 110 || description.length > 170)) {
    errors.push(label + ': description length ' + description.length + ' (want 110-170)');
  }
  if (title && title.length > 70 && rel !== 'index.html') errors.push(label + ': title length ' + title.length);

  for (const key of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) {
    if (!prop(html, key)) errors.push(label + ': missing ' + key);
  }
  if (prop(html, 'og:url') && canonical && prop(html, 'og:url') !== canonical) {
    errors.push(label + ': og:url does not match canonical');
  }
  if (!/twitter:card/.test(html)) errors.push(label + ': missing twitter card');
  if (!/InsuranceAgency/.test(html)) errors.push(label + ': missing InsuranceAgency schema');
  if (!/LocalBusiness/.test(html)) errors.push(label + ': missing LocalBusiness schema');
  if (!/442-359-5632|\\+1-442-359-5632/.test(html)) errors.push(label + ': missing phone');

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ldBlocks.length) errors.push(label + ': missing JSON-LD');
  ldBlocks.forEach((block) => {
    try { JSON.parse(block[1]); }
    catch (err) { errors.push(label + ': invalid JSON-LD (' + err.message + ')'); }
  });

  const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  const headings = [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  let prev = 0;
  headings.forEach((level) => {
    if (prev && level > prev + 1) errors.push(label + ': heading jump h' + prev + ' to h' + level);
    prev = level;
  });

  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  imgs.forEach((tag) => {
    if (!/\balt=/.test(tag)) errors.push(label + ': img missing alt: ' + tag.slice(0, 80));
  });

  if (/streetAddress/.test(html)) errors.push(label + ': schema includes streetAddress');
  if (/\d{1,5}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct)\b/.test(html)) {
    errors.push(label + ': possible street address invented');
  }

  const copyMatch = html.match(/data-seo-copy>([\s\S]*?)<\/div>/);
  if (copyMatch) {
    const count = wordsFromHtml(copyMatch[1]).length;
    expectedLanding.push({ rel, count });
    if (count < 600 || count > 900) errors.push(label + ': prose word count ' + count + ' (want 600-900)');
    const prose = copyMatch[1];
    if (/\d+\s?%/.test(prose)) errors.push(label + ': prose contains a percentage');
    const banned = ['testimonial', '5-star', 'five-star', 'clients say', 'customer said'];
    banned.forEach((b) => {
      if (prose.toLowerCase().includes(b)) errors.push(label + ': prose contains "' + b + '"');
    });
    if (!/FAQPage/.test(html)) errors.push(label + ': missing FAQPage schema');
    const questions = [...html.matchAll(/<summary>([^<]*)<\/summary>/g)].map((m) => m[1]);
    questions.forEach((q) => {
      if (!html.includes(JSON.stringify(q).slice(1, -1).replace(/\\"/g, '"')) && !html.includes(q)) {
        errors.push(label + ': FAQ schema may not include ' + q);
      }
    });
    // Visible question text must appear inside FAQPage JSON (escaped).
    const faqJson = html.match(/"@type": "FAQPage"[\s\S]*?\n  \}/);
    if (faqJson) {
      questions.forEach((q) => {
        const needle = q.replace(/&amp;/g, '&');
        if (!faqJson[0].includes(needle)) errors.push(label + ': FAQ question not in schema: ' + needle);
      });
    }
  }

  const hrefs = [...html.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
  hrefs.forEach((href) => {
    if (href.startsWith('/public/')) return;
    const [pathname, hash] = href.split('#');
    let target;
    if (pathname === '/' || pathname === '') target = path.join(root, 'index.html');
    else if (pathname.endsWith('.html')) target = path.join(root, pathname.slice(1));
    else target = path.join(root, pathname.slice(1), 'index.html');
    if (!fs.existsSync(target)) errors.push(label + ': broken internal link ' + href);
    void hash;
  });
}

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const robots = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
if (!/Sitemap:\s+https:\/\/driftstoneinsurance.com\/sitemap.xml/.test(robots)) {
  errors.push('robots.txt missing sitemap URL');
}
if (!/Disallow:\s+\/api\//.test(robots)) errors.push('robots.txt should disallow /api/');

files.forEach((file) => {
  const html = fs.readFileSync(file, 'utf8');
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/) || [])[1];
  if (canonical && !sitemap.includes('<loc>' + canonical + '</loc>')) {
    errors.push('sitemap missing ' + canonical);
  }
});

console.log('Pages checked: ' + files.length);
expectedLanding
  .sort((a, b) => a.count - b.count)
  .forEach((p) => console.log(String(p.count).padStart(4) + '  ' + p.rel));

const homeHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const privacyHtml = fs.readFileSync(path.join(root, 'privacy.html'), 'utf8');
const mustLink = [
  '/business-insurance',
  '/business-insurance/carlsbad',
  '/business-insurance/general-liability',
  '/business-insurance/workers-compensation',
  '/business-insurance/commercial-auto',
  '/business-insurance/business-owners-policy',
  '/business-insurance/professional-liability',
  '/business-insurance/cyber-liability',
  '/business-insurance/commercial-property',
  '/business-insurance/commercial-umbrella',
  '/industries/contractors',
  '/industries/restaurants',
  '/industries/retail',
  '/industries/professional-services',
  '/industries/real-estate',
  '/industries/transportation',
  '/industries/assisted-living',
  '/personal-insurance',
];
for (const href of mustLink) {
  if (!homeHtml.includes('href="' + href + '"')) errors.push('homepage missing link ' + href);
  if (!privacyHtml.includes('href="' + href + '"')) errors.push('privacy page missing link ' + href);
}

if (errors.length) {
  console.error('\n' + errors.length + ' problems:');
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}
console.log('\nSEO verification passed.');
