// Blog posts. The build writes /blog and /blog/<slug>/index.html.
//
// URL pattern
//   https://driftstoneinsurance.com/blog
//   https://driftstoneinsurance.com/blog/<slug>
//
// Drafts (draft: true) are kept in this file only. They are not written to
// disk and they are not added to sitemap.xml.
//
// To publish a post:
//   1. Set draft to false on that slug.
//   2. Fill in the fields below. Leave draft posts as { slug, draft: true }
//      until you are ready — do not add article copy while draft is true.
//        title        Headline. The document title adds " | Driftstone" when it fits.
//        description  Meta description, 110–170 characters.
//        date         YYYY-MM-DD
//        excerpt      One or two sentences for the blog index.
//        sections     Array of { h2, html }. html may include <h3> and <p>.
//        sources      Array of { title, url }. Shown at the end of the post.
//        faqs         Optional array of { q, a }. Adds the FAQ block and FAQPage schema.
//   3. From the repo root, run:
//        node scripts/build-pages.js
//        node scripts/verify-seo.js
//
// The post template adds the author line "Zach Williams, CA Lic #4168429",
// the date, breadcrumbs, Article/BlogPosting JSON-LD, and a quote CTA to
// /business-insurance#quote (the form there includes the free audit checkbox)
// plus the phone 442-359-5632.

module.exports = [
  { slug: 'contractor-insurance-san-diego-county', draft: true },
  { slug: 'home-auto-umbrella-california', draft: true },
  { slug: 'professional-liability-insurance-california', draft: true },
  { slug: 'rcfe-insurance-california-requirements', draft: true },
];
