// Shared HTML renderer for Driftstone landing pages.
// Pages are static files (no build step on Vercel). Regenerate with scripts/build-pages.js.

const SITE = 'https://driftstoneinsurance.com';
const ORG_ID = SITE + '/#organization';
const PHONE_DISPLAY = '442-359-5632';
const PHONE_TEL = '+14423595632';
const PHONE_E164 = '+1-442-359-5632';
const EMAIL = 'zach@driftstoneinsurance.com';

const CARRIERS = [
  'State Compensation Insurance Fund',
  'Mercury Insurance',
  'Markel',
  'Hagerty',
  'EMPLOYERS',
  'Chubb',
  'The Hanover Insurance Group',
  'Cabrillo Coastal',
  'Ameritas',
  'USLI',
  'Travelers',
  'The Hartford',
];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function organizationNode() {
  return {
    '@type': ['InsuranceAgency', 'LocalBusiness'],
    '@id': ORG_ID,
    name: 'Driftstone Insurance Solutions',
    url: SITE + '/',
    telephone: PHONE_E164,
    email: EMAIL,
    slogan: 'Protecting what matters.',
    description:
      'Independent insurance agency based in the Carlsbad area of North County San Diego, serving businesses and families across California and comparing coverage from multiple A-rated carriers.',
    image: SITE + '/public/og-image.png',
    logo: {
      '@type': 'ImageObject',
      url: SITE + '/public/logo.png',
      width: 512,
      height: 512,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Carlsbad',
      addressRegion: 'CA',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'State', name: 'California' },
      { '@type': 'City', name: 'Carlsbad' },
      { '@type': 'Place', name: 'North County San Diego' },
    ],
    sameAs: ['https://www.linkedin.com/in/zach-williams-0ab649288/'],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      identifier: '4168429',
      name: 'California Insurance License #4168429',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'California Department of Insurance',
      },
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: PHONE_E164,
      email: EMAIL,
      contactType: 'customer service',
      areaServed: 'US-CA',
      availableLanguage: ['English'],
    },
    founder: {
      '@type': 'Person',
      name: 'Zach Williams',
      sameAs: 'https://www.linkedin.com/in/zach-williams-0ab649288/',
    },
    knowsAbout: [
      'Business insurance',
      'General liability insurance',
      'Workers compensation insurance',
      'Commercial auto insurance',
      'Business owner policy',
      'Professional liability insurance',
      'Errors and omissions insurance',
      'Cyber liability insurance',
      'Commercial property insurance',
      'Commercial umbrella insurance',
      'Contractor insurance',
      'Restaurant insurance',
      'Retail insurance',
      'Real estate insurance',
      'Assisted living insurance',
      'Homeowners insurance',
      'Auto insurance',
      'Personal umbrella insurance',
    ],
  };
}

function getCrumbs(page) {
  if (page.crumbs && page.crumbs.length) return page.crumbs;
  return [
    { name: 'Home', href: '/' },
    { name: page.navLabel },
  ];
}

function schemaGraph(page) {
  const crumbs = getCrumbs(page).map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.href ? SITE + (c.href === '/' ? '/' : c.href) : page.url,
  }));
  const graph = [
    organizationNode(),
    {
      '@type': 'WebSite',
      '@id': SITE + '/#website',
      url: SITE + '/',
      name: 'Driftstone Insurance Solutions',
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'WebPage',
      '@id': page.url + '#webpage',
      url: page.url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': SITE + '/#website' },
      about: { '@id': ORG_ID },
      primaryImageOfPage: SITE + '/public/og-image.png',
      inLanguage: 'en-US',
      breadcrumb: { '@id': page.url + '#breadcrumb' },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': page.url + '#breadcrumb',
      itemListElement: crumbs,
    },
    {
      '@type': 'Service',
      '@id': page.url + '#service',
      name: page.serviceName,
      serviceType: page.serviceName,
      url: page.url,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'State', name: 'California' },
      description: page.description,
    },
  ];
  if (page.faqs && page.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': page.url + '#faq',
      url: page.url + '#faq',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function brandSvg() {
  return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M55 34c0 14-10.5 24-24.5 24C17 58 6 47.5 6 34.5 6 19 18 7 33 7c8 0 15 3.4 19.6 9-4.2-3.6-9.8-5.6-15.6-5.6-12.7 0-22.6 9.8-22.6 22.4 0 11.4 8.7 20.3 19.9 20.3 10.9 0 19.3-8 19.3-18.6 0-2.4-.4-4.6-1.2-6.6.9 1.9 2.6 3.7 2.6 6.1z" fill="#14484A"/>
          <ellipse cx="31" cy="44" rx="11" ry="4.6" fill="#6E7672"/>
          <ellipse cx="31" cy="36.6" rx="8.6" ry="3.9" fill="#8E9490"/>
          <ellipse cx="31" cy="30.4" rx="6.4" ry="3.2" fill="#A9AEA9"/>
          <ellipse cx="31" cy="25.2" rx="4.4" ry="2.5" fill="#C2C6C0"/>
        </svg>`;
}

function headerHtml(page) {
  const bizCurrent = page.path === '/business-insurance' ? ' aria-current="page"' : '';
  const personalCurrent = page.path === '/personal-insurance' ? ' aria-current="page"' : '';
  const blogCurrent = page.path === '/blog' || (page.path && String(page.path).startsWith('/blog/')) ? ' aria-current="page"' : '';
  const quoteLabel = page.form === 'personal' ? 'Request a quote' : 'Get a quote';
  const quoteHref = page.navQuoteHref || '#quote';
  return `<a class="skip" href="#top">Skip to content</a>
<header>
  <div class="wrap">
    <nav>
      <a class="brand" href="/" aria-label="Driftstone Insurance Solutions home">
        ${brandSvg()}
        <span class="brand-name">Driftstone<small>Insurance Solutions</small></span>
      </a>
      <ul class="nav-links" id="navLinks">
        <li><a href="/business-insurance"${bizCurrent}>Business</a></li>
        <li><a href="/personal-insurance"${personalCurrent}>Personal</a></li>
        <li><a href="/blog"${blogCurrent}>Blog</a></li>
        <li><a href="/#industries">Industries</a></li>
        <li><a href="/#why">Why independent</a></li>
        <li><a class="btn small" href="${quoteHref}">${quoteLabel}</a></li>
      </ul>
      <button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </nav>
  </div>
</header>`;
}

function crumbHtml(page) {
  const crumbs = getCrumbs(page);
  const parts = crumbs.map((c, i) => {
    const last = i === crumbs.length - 1;
    if (last || !c.href) return `<span aria-current="page">${esc(c.name)}</span>`;
    return `<a href="${c.href}">${esc(c.name)}</a>`;
  });
  return `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb">${parts.join('')}</nav></div>`;
}

function linkList(items, currentPath) {
  return items
    .map((item) => {
      const current = item.href === currentPath ? ' aria-current="page"' : '';
      return `<li><a href="${item.href}"${current}>${esc(item.label)}</a></li>`;
    })
    .join('\n');
}

function footerHtml(allPages, currentPath, quoteHref) {
  const business = allPages.filter((p) => p.group === 'business' || p.group === 'line' || p.group === 'place');
  const industries = allPages.filter((p) => p.group === 'industry');
  const personal = allPages.filter((p) => p.group === 'personal');
  const personalLinks = [
    ...personal.map((p) => ({ href: p.path, label: p.navLabel })),
    { href: '/personal-insurance#home', label: 'Home insurance' },
    { href: '/personal-insurance#auto', label: 'Auto insurance' },
    { href: '/personal-insurance#umbrella', label: 'Umbrella and bundles' },
    { href: '/#why', label: 'Why independent' },
    { href: quoteHref, label: 'Request a quote' },
  ];
  const carriers = CARRIERS.map((name) => `<li>${esc(name)}</li>`).join('\n');
  return `<footer>
  <div class="wrap">
    <div class="foot-explore">
      <div>
        <p class="foot-label">Business insurance</p>
        <ul>
          ${linkList(business.map((p) => ({ href: p.path, label: p.navLabel })), currentPath)}
        </ul>
      </div>
      <div>
        <p class="foot-label">Industries</p>
        <ul>
          ${linkList(industries.map((p) => ({ href: p.path, label: p.navLabel })), currentPath)}
        </ul>
      </div>
      <div>
        <p class="foot-label">Personal insurance</p>
        <ul>
          ${linkList(personalLinks, currentPath)}
        </ul>
      </div>
    </div>
    <div class="foot-grid">
      <div>
        <div class="foot-brand">Driftstone Insurance Solutions</div>
        <div class="foot-tag">Protecting what matters.</div>
        <p>An independent insurance agency based in the Carlsbad area of North County San Diego, serving businesses and families across California.</p>
      </div>
      <div>
        <p class="foot-label">Start here</p>
        <ul>
          <li><a href="/business-insurance">Business insurance</a></li>
          <li><a href="/personal-insurance">Home, auto, and umbrella</a></li>
          <li><a href="/blog"${currentPath === '/blog' || String(currentPath).startsWith('/blog/') ? ' aria-current="page"' : ''}>Articles</a></li>
          <li><a href="/business-insurance/carlsbad">Carlsbad and North County</a></li>
          <li><a href="/industries/assisted-living">Assisted living and senior care</a></li>
          <li><a href="/business-insurance/professional-liability">Professional liability</a></li>
          <li><a href="${quoteHref}">Request a quote</a></li>
        </ul>
      </div>
      <div>
        <p class="foot-label">Carriers we represent</p>
        <ul class="foot-carriers">
          ${carriers}
        </ul>
      </div>
      <div>
        <p class="foot-label">Contact</p>
        <ul>
          <li><a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a></li>
          <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
          <li><a href="/business-insurance/carlsbad">Carlsbad and North County San Diego, CA</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-legal">
      <span>&copy; 2026 Driftstone Insurance Solutions. All rights reserved.</span>
      <a href="/privacy.html">Privacy Policy</a>
      <span>CA License #4168429</span>
    </div>
  </div>
</footer>`;
}

function proseHtml(page) {
  const sections = page.sections
    .map((s) => `<h2>${esc(s.h2)}</h2>\n${s.html}`)
    .join('\n');
  return `<section id="guide">
  <div class="wrap prose" data-seo-copy>
    ${sections}
    <p class="disclaimer">The descriptions on this page are general information about how these coverages are commonly structured. They are not a quote, a binder, or a promise that a claim will be paid. Policy forms, exclusions, and carrier eligibility decide what you can buy and what a policy responds to. Driftstone will walk through that with you in plain English.</p>
  </div>
</section>`;
}

function cardsHtml(page) {
  if (!page.cards || !page.cards.length) return '';
  const cards = page.cards
    .map(
      (c) => `<a class="cov-card" href="${c.href}"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></a>`
    )
    .join('\n');
  return `<section id="coverage">
  <div class="wrap">
    <p class="eyebrow">Coverage lines</p>
    <h2>${esc(page.cardsTitle || 'Explore a line of coverage.')}</h2>
    <p class="lede">${esc(page.cardsLede || 'Each line answers a different question. Follow the one that matches the contract, the lease, or the risk you actually have.')}</p>
    <div class="cov-grid">
      ${cards}
    </div>
  </div>
</section>`;
}

function pillsHtml(page) {
  if (!page.pills || !page.pills.length) return '';
  const pills = page.pills
    .map((p) => `<a class="ind-pill" href="${p.href}">${esc(p.label)}</a>`)
    .join('\n');
  return `<section class="alt" id="industries">
  <div class="wrap">
    <p class="eyebrow">Industries</p>
    <h2>${esc(page.pillsTitle || 'Built around how the business actually runs.')}</h2>
    <div class="ind-row">
      ${pills}
    </div>
    ${page.pillsNote ? `<p class="ind-note">${page.pillsNote}</p>` : ''}
  </div>
</section>`;
}

function relatedHtml(page) {
  if (!page.related || !page.related.length) return '';
  const cards = page.related
    .map(
      (r) => `<a href="${r.href}"><strong>${esc(r.title)}</strong><span>${esc(r.text)}</span></a>`
    )
    .join('\n');
  return `<section>
  <div class="wrap">
    <p class="eyebrow">Keep reading</p>
    <h2>${esc(page.relatedTitle || 'Related pages')}</h2>
    <div class="related">
      ${cards}
    </div>
  </div>
</section>`;
}

function auditHtml(page) {
  if (page.form === 'personal') {
    return `<section>
  <div class="wrap">
    <aside class="audit-band" id="audit">
      <p class="eyebrow">If you also own a business</p>
      <h2>Personal policies and business policies do not cover each other.</h2>
      <p>A home office, a vehicle used for work, or a rental house can fall in the gap between them. Qualifying businesses can request a quote and a free AI-powered coverage audit — a plain-English look at how current policies line up with the work you described. It is a starting point for a conversation, not a coverage opinion.</p>
      <p class="audit-actions"><a class="btn" href="/business-insurance#audit">See the business audit</a> <a class="quiet-link" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a></p>
    </aside>
  </div>
</section>`;
  }
  return `<section>
  <div class="wrap">
    <aside class="audit-band" id="audit">
      <p class="eyebrow">For qualifying businesses</p>
      <h2>Add a free AI-powered coverage audit.</h2>
      <p>If you already have policies, ask for the audit with your quote. It reads the coverage you carry against the operations you described and surfaces questions worth asking — possible gaps, overlaps, and limits that may not match a lease or a contract. It is a starting point for a conversation with the agency, not a substitute for the policy forms and not a promise of what a claim will pay.</p>
      <p class="audit-actions"><a class="btn" href="#quote">Request a quote and audit</a> <a class="quiet-link" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a></p>
    </aside>
  </div>
</section>`;
}

function processHtml(page) {
  const steps = page.steps || [
    {
      t: 'Tell us what you are protecting',
      p: 'A short conversation or the form below. We ask about operations, property, people, vehicles, and contracts — the real exposure, not a generic checkbox.',
    },
    {
      t: 'We shop the market',
      p: 'Driftstone is independent, so the risk goes to multiple A-rated carriers. Options come back explained side by side, usually within one business day.',
    },
    {
      t: 'You choose. We stay for the renewal.',
      p: 'Binding, certificates, changes, and a re-shop at every renewal. If a market pulls back, you keep the agency. One number when something changes.',
    },
  ];
  const items = steps
    .map(
      (s, i) => `<div class="step">
        <div class="step-num">${i + 1}</div>
        <h3>${esc(s.t)}</h3>
        <p>${esc(s.p)}</p>
      </div>`
    )
    .join('\n');
  return `<section class="alt" id="process">
  <div class="wrap">
    <p class="eyebrow">How it works</p>
    <h2>Three steps. No pressure at any of them.</h2>
    <div class="steps">
      ${items}
    </div>
    <p class="turnaround">
      <svg viewBox="0 0 24 24" fill="none" stroke="#2C7A74" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
      Quotes usually come back within one business day, depending on complexity and the information carriers need.
    </p>
  </div>
</section>`;
}

function faqHtml(page) {
  const items = page.faqs
    .map(
      (f) => `<details>
        <summary>${esc(f.q)}</summary>
        <p class="faq-a">${esc(f.a)}</p>
      </details>`
    )
    .join('\n');
  return `<section id="faq">
  <div class="wrap">
    <p class="eyebrow">Common questions</p>
    <h2>Answers before you ask.</h2>
    <div class="faq">
      ${items}
    </div>
  </div>
</section>`;
}

function businessForm() {
  return `<div class="quote-shell">
      <div class="form-progress" aria-hidden="true">
        <div class="prog-stone done" id="ps1"></div>
        <div class="prog-stone active" id="ps2"></div>
        <div class="prog-stone" id="ps3"></div>
        <span class="prog-label" id="progLabel">Step 2 of 3</span>
      </div>
      <form id="quoteForm" novalidate>
        <div class="fstep on" data-step="2">
          <h3>Tell us a little more.</h3>
          <div class="field" id="bizNameField">
            <label for="bizname">Business name <span style="color:var(--stone);font-weight:400">(if applicable)</span></label>
            <input type="text" id="bizname" name="bizname" autocomplete="organization" placeholder="e.g. Coastal Builders Inc.">
          </div>
          <div class="frow">
            <div class="field">
              <label for="city">City</label>
              <input type="text" id="city" name="city" autocomplete="address-level2" placeholder="e.g. Carlsbad" required>
            </div>
            <div class="field">
              <label for="timeline">When do you need coverage?</label>
              <select id="timeline" name="timeline">
                <option>As soon as possible</option>
                <option>Within 30 days</option>
                <option>At my next renewal</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="details">Anything we should know?</label>
            <textarea id="details" name="details" rows="3" placeholder="Current carrier, what you do, number of vehicles or employees — whatever is useful."></textarea>
          </div>
          <label class="check"><input type="checkbox" id="audit" name="audit" value="yes"> Request the free AI-powered coverage audit (qualifying businesses)</label>
          <div class="form-nav">
            <span></span>
            <button type="button" class="btn" id="next2">Continue</button>
          </div>
        </div>
        ${contactStep(2)}
        ${doneStep('We will review your details and reach out with options — usually within one business day.')}
      </form>
      <p class="interim">Prefer to skip the form? Email <a href="mailto:${EMAIL}">${EMAIL}</a> or call <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>
    </div>`;
}

function personalForm() {
  return `<div class="quote-shell" id="quote-start">
      <div class="form-progress" aria-hidden="true">
        <div class="prog-stone active" id="ps1"></div>
        <div class="prog-stone" id="ps2"></div>
        <div class="prog-stone" id="ps3"></div>
        <span class="prog-label" id="progLabel">Step 1 of 3</span>
      </div>
      <form id="quoteForm" novalidate>
        <div class="fstep on" data-step="1">
          <h3>What do you need covered?</h3>
          <div class="chips" role="group" aria-label="Coverage type">
            <button type="button" class="chip" data-val="home"><strong>Home</strong><span>Homeowners, condo, renters, landlord</span></button>
            <button type="button" class="chip" data-val="auto"><strong>Auto</strong><span>Cars and other personal vehicles</span></button>
            <button type="button" class="chip" data-val="umbrella"><strong>Umbrella</strong><span>Extra liability over home and auto</span></button>
            <button type="button" class="chip" data-val="bundle"><strong>Bundle</strong><span>Home, auto, and umbrella together</span></button>
          </div>
          <div class="form-nav">
            <span></span>
            <button type="button" class="btn" id="next1" disabled style="opacity:.5">Continue</button>
          </div>
        </div>
        <div class="fstep" data-step="2">
          <h3>Tell us a little more.</h3>
          <div class="field" id="bizNameField">
            <label for="bizname">Property or household name <span style="color:var(--stone);font-weight:400">(optional)</span></label>
            <input type="text" id="bizname" name="bizname" autocomplete="organization" placeholder="Optional — helpful for a rental or bundle">
          </div>
          <div class="frow">
            <div class="field">
              <label for="city">City</label>
              <input type="text" id="city" name="city" autocomplete="address-level2" placeholder="e.g. Carlsbad" required>
            </div>
            <div class="field">
              <label for="timeline">When do you need coverage?</label>
              <select id="timeline" name="timeline">
                <option>As soon as possible</option>
                <option>Within 30 days</option>
                <option>At my next renewal</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="details">Anything we should know?</label>
            <textarea id="details" name="details" rows="3" placeholder="Current carrier, renewal date, drivers, or the kind of home — whatever is useful."></textarea>
          </div>
          <div class="form-nav">
            <button type="button" class="back-link" data-back="1">&larr; Back</button>
            <button type="button" class="btn" id="next2">Continue</button>
          </div>
        </div>
        ${contactStep(2)}
        ${doneStep('We will review your details and reach out with options — usually within one business day.')}
      </form>
      <p class="interim">Prefer to skip the form? Email <a href="mailto:${EMAIL}">${EMAIL}</a> or call <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>
    </div>`;
}

function contactStep(back) {
  return `<div class="fstep" data-step="3">
          <h3>Where should we send your options?</h3>
          <div class="frow">
            <div class="field">
              <label for="fname">Name</label>
              <input type="text" id="fname" name="fname" autocomplete="name" required>
            </div>
            <div class="field">
              <label for="phone">Phone</label>
              <input type="tel" id="phone" name="phone" autocomplete="tel" inputmode="tel" required>
              <p class="err-msg">Please enter a valid 10-digit phone number.</p>
            </div>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" autocomplete="email" required>
            <p class="err-msg">Please enter a valid email address.</p>
          </div>
          <div class="field">
            <label for="pref">Preferred contact</label>
            <select id="pref" name="pref">
              <option>Call me</option>
              <option>Text me</option>
              <option>Email me</option>
            </select>
          </div>
          <div class="hp-field" aria-hidden="true">
            <label for="website">Website</label>
            <input type="text" id="website" name="website" tabindex="-1" autocomplete="off">
          </div>
          <div class="form-nav">
            <button type="button" class="back-link" data-back="${back}">&larr; Back</button>
            <button type="submit" class="btn">Request my quote</button>
          </div>
          <p class="form-status" id="formStatus" role="status"></p>
          <p class="privacy-note">By submitting, you agree to our <a href="/privacy.html">Privacy Policy</a>.</p>
        </div>`;
}

function doneStep(message) {
  return `<div class="fstep" data-step="done">
          <div class="form-done">
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="#EEF3EE" stroke="#2C7A74" stroke-width="2"/>
              <path d="M20 33l8 8 16-17" stroke="#14484A" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <h3>Request received.</h3>
            <p>${message}</p>
          </div>
        </div>`;
}

function quoteHtml(page) {
  const form = page.form === 'personal' ? personalForm() : businessForm();
  return `<section class="quote-sec" id="quote">
  <div class="wrap">
    <p class="eyebrow">${esc(page.quoteEyebrow || 'Request a quote')}</p>
    <h2>${esc(page.quoteTitle || 'Start the conversation.')}</h2>
    <p class="lede">${esc(page.quoteLede || 'No obligation. Options from carriers that fit, usually within one business day. You can also call ' + PHONE_DISPLAY + '.')}</p>
    ${form}
  </div>
</section>`;
}

function formScript(page) {
  const coverageLine = page.form === 'personal' ? 'let coverage=null;' : `const coverage='business';`;
  const chipBlock =
    page.form === 'personal'
      ? `const next1=document.getElementById('next1');
document.querySelectorAll('.chip').forEach(ch=>{
  ch.addEventListener('click',()=>{
    document.querySelectorAll('.chip').forEach(c=>c.classList.remove('sel'));
    ch.classList.add('sel');
    coverage=ch.dataset.val;
    next1.disabled=false;next1.style.opacity='1';
    const hide=coverage==='home'||coverage==='auto'||coverage==='umbrella';
    document.getElementById('bizNameField').style.display=hide?'none':'block';
  });
});
next1.addEventListener('click',()=>{if(coverage)showStep(2);});`
      : '';
  const auditLine =
    page.form === 'personal'
      ? `audit:''`
      : `audit:(document.getElementById('audit')&&document.getElementById('audit').checked)?'Yes — free AI-powered coverage audit':''`;
  return `<script>
const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',String(open));
  menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
});
function closeMenu(){
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.setAttribute('aria-label','Open menu');
}
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{
  if(navLinks.classList.contains('open')&&!navLinks.contains(e.target)&&!menuBtn.contains(e.target))closeMenu();
});

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.remove('reveal-pre');
        e.target.classList.add('reveal-in');
        io.unobserve(e.target);
      }
    });
  },{threshold:.12});
  document.querySelectorAll('main section:not(.hero)').forEach(el=>{
    const top=el.getBoundingClientRect().top;
    if(top<window.innerHeight)return;
    el.classList.add('reveal-pre');
    io.observe(el);
  });
}

${coverageLine}
const steps=document.querySelectorAll('.fstep');
const stones={1:document.getElementById('ps1'),2:document.getElementById('ps2'),3:document.getElementById('ps3')};
const progLabel=document.getElementById('progLabel');
const quoteFormEl=document.getElementById('quoteForm');
let stepSeq=0;
function setStep(n){
  steps.forEach(s=>s.classList.toggle('on',s.dataset.step==String(n)));
  if(n==='done'){
    Object.values(stones).forEach(s=>{s.classList.remove('active');s.classList.add('done');});
    progLabel.textContent='Done';
    return;
  }
  for(let i=1;i<=3;i++){
    stones[i].classList.toggle('done',i<n);
    stones[i].classList.toggle('active',i===n);
  }
  progLabel.textContent='Step '+n+' of 3';
}
function showStep(n){
  const seq=++stepSeq;
  const from=document.querySelector('.fstep.on');
  const to=document.querySelector('.fstep[data-step="'+String(n)+'"]');
  if(reduceMotion||!from||!to||from===to){setStep(n);return;}
  const h0=quoteFormEl.offsetHeight;
  quoteFormEl.classList.add('stepping');
  quoteFormEl.style.height=h0+'px';
  from.style.opacity='0';
  setTimeout(()=>{
    if(seq!==stepSeq)return;
    from.style.opacity='';
    to.style.opacity='0';
    setStep(n);
    quoteFormEl.style.height='';
    const h1=quoteFormEl.offsetHeight;
    quoteFormEl.style.height=h0+'px';
    void quoteFormEl.offsetHeight;
    quoteFormEl.style.height=h1+'px';
    to.style.opacity='';
    setTimeout(()=>{
      if(seq!==stepSeq)return;
      quoteFormEl.style.height='';
      quoteFormEl.classList.remove('stepping');
    },320);
  },260);
}
${chipBlock}
const EMAIL_RE=/^[^\\s@]+@[^\\s@]+\\.[A-Za-z]{2,}$/;
const validators={
  city:v=>!!v.trim(),
  fname:v=>!!v.trim(),
  phone:v=>{const d=v.replace(/\\D/g,'');return d.length===10||(d.length===11&&d[0]==='1');},
  email:v=>EMAIL_RE.test(v.trim())
};
function checkField(id,show){
  const el=document.getElementById(id);
  const ok=validators[id](el.value);
  if(show||ok)el.closest('.field').classList.toggle('invalid',!ok);
  return ok;
}
['phone','email'].forEach(id=>{
  document.getElementById(id).addEventListener('blur',()=>checkField(id,true));
});
Object.keys(validators).forEach(id=>{
  document.getElementById(id).addEventListener('input',()=>checkField(id,false));
});
document.getElementById('next2').addEventListener('click',()=>{
  if(!checkField('city',true)){document.getElementById('city').focus();return;}
  showStep(3);
});
document.querySelectorAll('.back-link').forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.back))));
const submitBtn=quoteFormEl.querySelector('button[type="submit"]');
const statusEl=document.getElementById('formStatus');
quoteFormEl.addEventListener('submit',async e=>{
  e.preventDefault();
  statusEl.className='form-status';statusEl.textContent='';
  let firstBad=null;
  ['fname','phone','email'].forEach(id=>{
    if(!checkField(id,true)&&!firstBad)firstBad=document.getElementById(id);
  });
  if(firstBad){firstBad.focus();return;}
  const val=id=>document.getElementById(id).value;
  const payload={
    coverage,
    bizname:val('bizname'),city:val('city'),timeline:val('timeline'),details:val('details'),
    fname:val('fname'),phone:val('phone'),email:val('email'),pref:val('pref'),
    website:val('website'),
    ${auditLine},
    page:${JSON.stringify(page.pageLabel)}
  };
  submitBtn.disabled=true;
  try{
    const res=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(!res.ok)throw new Error('HTTP '+res.status);
    showStep('done');
  }catch(err){
    statusEl.textContent='Something went wrong sending your request. Please email ${EMAIL} or call ${PHONE_DISPLAY}.';
    statusEl.classList.add('bad');
  }finally{
    submitBtn.disabled=false;
  }
});
</script>`;
}

const CSS = `
:root{
  color-scheme:light;
  --header-h:74px;
  --pine:#14484A;
  --ink:#0C2D2F;
  --sea:#2C7A74;
  --stone:#8E9490;
  --paper:#F6F4EC;
  --sand:#EAE6D8;
  --white:#FDFCF8;
  --display:'Fraunces',Georgia,serif;
  --body:'Figtree',-apple-system,sans-serif;
  --max:1160px;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:calc(var(--header-h) + 16px)}
body{font-family:var(--body);color:var(--ink);background:var(--paper);line-height:1.6;font-size:17px;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit}
:focus-visible{outline:3px solid var(--sea);outline-offset:3px;border-radius:2px}
.skip{position:absolute;left:-999px;top:8px;background:var(--white);color:var(--pine);padding:8px 14px;z-index:80;border-radius:8px;font-weight:600}
.skip:focus{left:12px}
.wrap{max-width:var(--max);margin:0 auto;padding:0 24px}
.eyebrow{font-size:12.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sea)}
h1,h2,h3{font-family:var(--display);font-weight:340;line-height:1.12;letter-spacing:-.01em}
h2{font-size:clamp(30px,4.2vw,44px);margin:14px 0 18px}
.lede{font-size:clamp(17px,2vw,19.5px);color:#3A5254;max-width:62ch}
header{position:sticky;top:0;z-index:50;background:rgba(246,244,236,.92);backdrop-filter:blur(10px);border-bottom:1px solid rgba(20,72,74,.12)}
header nav{display:flex;align-items:center;justify-content:space-between;height:var(--header-h)}
.brand{display:flex;align-items:center;gap:11px;text-decoration:none}
.brand svg{width:40px;height:40px;flex-shrink:0}
.brand-name{font-family:var(--display);font-weight:500;font-size:19px;letter-spacing:.01em;color:var(--pine);line-height:1.05}
.brand-name small{display:block;font-family:var(--body);font-weight:600;font-size:9.5px;letter-spacing:.22em;text-transform:uppercase;color:var(--stone)}
.nav-links{display:flex;align-items:center;gap:30px;list-style:none}
.nav-links a{text-decoration:none;font-weight:500;font-size:15px;color:var(--ink);transition:color .18s}
.nav-links a:hover{color:var(--sea)}
.nav-links a[aria-current="page"]{color:var(--sea)}
.nav-links a.btn,.nav-links a.btn:hover{color:var(--white)}
.btn{display:inline-block;background:var(--pine);color:var(--white);text-decoration:none;font-weight:600;font-size:15px;padding:13px 26px;border-radius:100px;border:none;cursor:pointer;transition:background .18s,transform .18s;font-family:var(--body)}
.btn:hover{background:var(--sea);transform:translateY(-1px)}
.btn.small{padding:10px 20px;font-size:14px}
.menu-btn{display:none;background:none;border:none;cursor:pointer;padding:8px}
.menu-btn span{display:block;width:22px;height:2px;background:var(--pine);margin:5px 0;transition:.25s}
.crumbs{display:flex;flex-wrap:wrap;align-items:center;padding:18px 0 0;font-size:13.5px;font-weight:600;color:var(--stone)}
.crumbs > * + *::before{content:"/";color:var(--stone);font-weight:500;padding:0 8px}
.crumbs a{color:var(--pine);text-decoration:none}
.crumbs a:hover{color:var(--sea)}
.hero{padding:36px 0 64px;position:relative;overflow:hidden}
.hero h1{font-size:clamp(38px,5.2vw,60px);margin:16px 0 22px;color:var(--pine);max-width:18ch}
.hero-arc{position:absolute;right:-120px;top:30px;width:460px;height:460px;opacity:.5;pointer-events:none}
.hero .wrap{position:relative}
.hero-actions{display:flex;align-items:center;gap:26px;margin-top:34px;flex-wrap:wrap}
.quiet-link{font-weight:600;font-size:15px;text-decoration:none;color:var(--pine);border-bottom:2px solid var(--sand);padding-bottom:3px;transition:border-color .18s}
.quiet-link:hover{border-color:var(--sea)}
.trust-line{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:30px;font-size:13.5px;font-weight:600;color:var(--stone);letter-spacing:.02em}
.trust-line span::after{content:"·";margin-left:10px;color:var(--sand)}
.trust-line span:last-child::after{content:""}
section{padding:88px 0}
.prose{max-width:74ch}
.prose h2{margin-top:8px}
.prose h2:not(:first-child){margin-top:40px}
.prose h3{font-size:24px;color:var(--pine);margin:28px 0 10px}
.prose p{color:#3A5254;margin:0 0 16px}
.prose ul,.prose ol{margin:0 0 18px;padding-left:1.2em;color:#3A5254}
.prose li{margin-bottom:8px}
.prose a{color:var(--pine);font-weight:600;text-underline-offset:3px}
.prose a:hover{color:var(--sea)}
.prose .callout{background:var(--white);border-left:3px solid var(--sea);padding:14px 18px;border-radius:0 12px 12px 0}
.prose .disclaimer{font-size:14.5px;color:var(--stone);margin-top:28px}
.post-list{display:grid;gap:16px;margin-top:32px}
.post-list a{display:block;background:var(--white);border:1px solid rgba(20,72,74,.14);border-radius:14px;padding:22px 22px 18px;text-decoration:none;transition:border-color .2s,transform .2s}
.post-list a:hover{border-color:var(--sea);transform:translateY(-2px)}
.post-list time{display:block;font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--stone);margin-bottom:8px}
.post-list strong{display:block;color:var(--pine);font-family:var(--display);font-weight:500;font-size:26px;line-height:1.2;margin-bottom:8px}
.post-list span{display:block;color:#3A5254;font-size:15.5px;max-width:68ch}
.empty-note{background:var(--white);border:1px solid rgba(20,72,74,.14);border-radius:18px;padding:32px 32px 28px;max-width:68ch;margin-top:28px}
.empty-note h2{margin-top:0}
.empty-note p{color:#3A5254;max-width:62ch}
.empty-actions{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-top:22px}
.article-head{padding:28px 0 8px}
.article-head h1{font-size:clamp(36px,5vw,56px);color:var(--pine);max-width:18ch;margin:12px 0 14px}
.byline{font-size:14.5px;font-weight:600;color:var(--stone);margin:0 0 8px}
.byline time{font-weight:600}
.sources{margin-top:8px}
.sources a{color:var(--pine);font-weight:600}
.cov-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:36px}
.cov-card{display:block;background:var(--white);border:1px solid rgba(20,72,74,.14);border-radius:14px;padding:26px 26px 24px;text-decoration:none;transition:border-color .2s,transform .2s}
.cov-card:hover{border-color:var(--sea);transform:translateY(-3px)}
.cov-card h3{font-size:19px;font-family:var(--body);font-weight:600;color:var(--pine);margin-bottom:7px;display:flex;align-items:center;gap:10px}
.cov-card h3::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--sea);flex-shrink:0}
.cov-card p{font-size:14.5px;color:#3A5254;line-height:1.55}
.alt{background:var(--sand)}
.ind-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.ind-pill{background:var(--paper);border:1px solid rgba(20,72,74,.16);border-radius:100px;padding:11px 22px;font-size:15px;font-weight:600;color:var(--pine);text-decoration:none}
.ind-pill:hover{border-color:var(--sea);color:var(--sea)}
.ind-note{margin-top:26px;font-size:16px;color:#3A5254;max-width:68ch}
.related{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px}
.related a{display:block;background:var(--white);border:1px solid rgba(20,72,74,.14);border-radius:14px;padding:18px 18px 16px;text-decoration:none;transition:border-color .2s,transform .2s}
.related a:hover{border-color:var(--sea);transform:translateY(-3px)}
.related strong{display:block;color:var(--pine);font-size:16.5px;margin-bottom:4px}
.related span{display:block;color:#3A5254;font-size:14.5px;font-weight:500;line-height:1.5}
.audit-band{background:var(--white);border:1px solid rgba(20,72,74,.14);border-radius:18px;padding:32px 32px 28px}
.audit-band h2{margin-top:8px}
.audit-band p{color:#3A5254;max-width:68ch}
.audit-actions{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-top:22px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:48px}
.step{position:relative;padding-top:18px}
.step-num{font-family:var(--display);font-size:52px;font-weight:340;color:var(--sea);opacity:.45;line-height:1}
.step h3{font-size:20px;font-family:var(--body);font-weight:600;margin:12px 0 8px;color:var(--pine)}
.step p{font-size:15px;color:#3A5254}
.turnaround{margin-top:40px;font-size:14.5px;color:#3A5254;display:flex;align-items:center;gap:10px}
.turnaround svg{width:18px;height:18px;flex-shrink:0}
.quote-sec{background:var(--pine);color:var(--paper)}
.quote-sec .eyebrow{color:#8FC7BE}
.quote-sec h2{color:var(--paper)}
.quote-sec .lede{color:rgba(246,244,236,.78)}
.quote-shell{background:var(--paper);color:var(--ink);border-radius:20px;padding:44px;margin-top:36px;max-width:720px;box-shadow:0 30px 70px -30px rgba(0,0,0,.45)}
.field{margin-bottom:18px}
.field label{display:block;font-size:13.5px;font-weight:600;color:var(--pine);margin-bottom:7px}
.field input,.field select,.field textarea{width:100%;padding:13px 15px;border:1.5px solid rgba(20,72,74,.2);border-radius:11px;font-family:var(--body);font-size:15.5px;background:var(--white);color:var(--ink)}
.field input:focus,.field select:focus,.field textarea:focus{outline:none;border-color:var(--sea);box-shadow:0 0 0 3px rgba(44,122,116,.15)}
.field .err-msg{display:none;font-size:13px;color:#B4552D;margin-top:6px;font-weight:500}
.field.invalid input,.field.invalid select{border-color:#B4552D}
.field.invalid .err-msg{display:block}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.form-progress{display:flex;align-items:center;gap:14px;margin-bottom:34px}
.prog-stone{width:34px;height:14px;border-radius:100px;background:var(--sand);transition:background .3s,width .3s}
.prog-stone.done{background:var(--sea)}
.prog-stone.active{background:var(--pine);width:52px}
.prog-label{font-size:13px;font-weight:600;color:var(--stone);margin-left:auto}
.fstep{display:none}
.fstep.on{display:block;transition:opacity .25s ease-out}
#quoteForm.stepping{transition:height .3s ease;overflow:hidden}
.fstep h3{font-size:24px;color:var(--pine);margin-bottom:22px}
.form-nav{display:flex;justify-content:space-between;align-items:center;margin-top:30px}
.back-link{background:none;border:none;font-family:var(--body);font-weight:600;font-size:14.5px;color:var(--stone);cursor:pointer;padding:8px 0}
.back-link:hover{color:var(--pine)}
.form-done{text-align:center;padding:30px 10px}
.form-done svg{width:60px;height:60px;margin:0 auto 20px}
.form-done h3{font-size:26px;color:var(--pine);margin-bottom:10px}
.form-done p{color:#3A5254;max-width:42ch;margin:0 auto}
.hp-field{position:absolute!important;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden}
.interim{margin-top:22px;padding-top:20px;border-top:1px solid rgba(20,72,74,.14);font-size:14.5px;color:#3A5254}
.interim a{font-weight:600;color:var(--pine)}
.form-status{display:none;margin-top:18px;padding:14px 18px;border-radius:11px;font-size:14.5px;font-weight:500}
.form-status.bad{display:block;background:#F7EDE7;color:#8A3D1E;border:1px solid rgba(180,85,45,.35)}
.check{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;color:var(--ink);margin:4px 0 2px;cursor:pointer}
.check input{margin-top:4px;accent-color:var(--pine);width:16px;height:16px;flex-shrink:0}
.chips{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.chip{border:1.5px solid rgba(20,72,74,.2);background:var(--white);border-radius:14px;padding:20px 18px;cursor:pointer;text-align:left;font-family:var(--body);transition:border-color .18s,background .18s}
.chip strong{display:block;font-size:16px;color:var(--pine);margin-bottom:3px}
.chip span{font-size:13.5px;color:var(--stone)}
.chip.sel{border-color:var(--pine);background:#EEF3EE;box-shadow:inset 0 0 0 1px var(--pine)}
.faq{max-width:780px;margin-top:28px}
.faq details{border-bottom:1px solid rgba(20,72,74,.14)}
.faq details:first-child{border-top:1px solid rgba(20,72,74,.14)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 2px;font-weight:600;font-size:17px;color:var(--pine)}
.faq summary:hover{color:var(--sea)}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font-family:var(--display);font-size:26px;font-weight:340;color:var(--sea);line-height:1;flex-shrink:0}
.faq details[open] summary::after{content:"–"}
.faq .faq-a{padding:0 2px 24px;color:#3A5254;font-size:15.5px;max-width:66ch}
footer{background:var(--ink);color:rgba(246,244,236,.75);padding:60px 0 36px;font-size:14.5px}
.foot-explore{display:grid;grid-template-columns:1.35fr 1fr .9fr;gap:28px 36px;margin-bottom:36px;padding-bottom:32px;border-bottom:1px solid rgba(246,244,236,.14)}
.foot-explore ul,.foot-grid ul{list-style:none;display:grid;gap:9px}
.foot-explore a,.foot-grid a{text-decoration:none;transition:color .18s}
.foot-explore a:hover,.foot-grid a:hover{color:#8FC7BE}
.foot-explore a[aria-current="page"]{color:#8FC7BE}
.foot-label{color:var(--paper);font-size:14px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-bottom:14px}
.foot-grid{display:grid;grid-template-columns:1.3fr .9fr 1.3fr .9fr;gap:40px;margin-bottom:44px}
.foot-carriers{grid-template-columns:1fr 1fr;column-gap:18px;font-size:13.5px}
.foot-brand{font-family:var(--display);font-size:21px;color:var(--paper);margin-bottom:10px}
.foot-tag{font-style:italic;font-family:var(--display);color:#8FC7BE;margin-bottom:16px}
.foot-legal{border-top:1px solid rgba(246,244,236,.14);padding-top:26px;font-size:13px;color:rgba(246,244,236,.5);display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
.foot-legal a{color:inherit;text-decoration:none}
.foot-legal a:hover{color:#8FC7BE}
.privacy-note{font-size:13px;color:var(--stone);margin-top:14px}
.privacy-note a{color:var(--pine);font-weight:600}
.call-bar{display:none}
.reveal-pre{opacity:0;transform:translateY(18px)}
.reveal-in{opacity:1;transform:none;transition:opacity .55s ease,transform .55s ease}
@supports (-webkit-touch-callout:none){
  h1,h2,h3,.brand-name,.step-num,.foot-brand,.foot-tag{font-optical-sizing:none;font-synthesis:none}
  .brand svg{width:32px;height:32px}
}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important}
  .reveal-pre{opacity:1;transform:none}
  html{scroll-behavior:auto}
}
@media(max-width:900px){
  .hero{padding:28px 0 48px}
  .hero-arc{display:none}
  .cov-grid,.steps,.related,.chips,.frow,.foot-explore,.foot-grid{grid-template-columns:1fr}
  .nav-links{position:fixed;inset:74px 0 auto 0;background:var(--paper);flex-direction:column;align-items:flex-start;padding:26px 24px 32px;gap:20px;border-bottom:1px solid rgba(20,72,74,.15);transform:translateY(-130%);transition:transform .3s ease;box-shadow:0 20px 40px -20px rgba(0,0,0,.2)}
  .nav-links.open{transform:none}
  .menu-btn{display:block}
  section{padding:64px 0}
  .quote-shell{padding:30px 22px}
  body{padding-bottom:66px}
  .call-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;gap:10px;background:var(--pine);padding:10px 14px calc(10px + env(safe-area-inset-bottom));box-shadow:0 -10px 30px -12px rgba(0,0,0,.35)}
  .call-bar a{flex:1;text-align:center;text-decoration:none;font-weight:600;font-size:15px;padding:12px 10px;border-radius:100px}
  .call-bar .cb-call{background:var(--paper);color:var(--pine)}
  .call-bar .cb-quote{background:rgba(246,244,236,.14);color:var(--paper);border:1px solid rgba(246,244,236,.35)}
}
`;

function documentHead({ title, description, url, ogType, json }) {
  return `<head>
<!-- Generated by scripts/build-pages.js. Edit scripts/content and rebuild. -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-43154WCXNS"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-43154WCXNS');
</script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#14484A">
<meta name="robots" content="index, follow, max-image-preview:large">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${esc(ogType || 'website')}">
<meta property="og:site_name" content="Driftstone Insurance Solutions">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/public/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Driftstone Insurance Solutions — coverage that stands steady, whatever the tide.">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${SITE}/public/og-image.png">
<link rel="icon" href="/public/logo.png" type="image/png">
<link rel="apple-touch-icon" href="/public/logo.png">
<script type="application/ld+json">
${json}
</script>
<link rel="preconnect" href="https://www.googletagmanager.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,340;9..144,400;9..144,500&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,340;9..144,400;9..144,500&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet"></noscript>
<style>${CSS}</style>
</head>`;
}

function renderPage(page, allPages) {
  const json = JSON.stringify(schemaGraph(page), null, 2);
  const trust = (page.trust || ['Independent agency', 'Multiple A-rated carriers', 'Licensed in California'])
    .map((t) => `<span>${esc(t)}</span>`)
    .join('');
  const quoteHref = '#quote';
  return `<!DOCTYPE html>
<html lang="en">
${documentHead({ title: page.title, description: page.description, url: page.url, ogType: 'website', json })}
<body>
${headerHtml(page)}
${crumbHtml(page)}
<main id="top">
<section class="hero">
  <svg class="hero-arc" viewBox="0 0 300 300" fill="none" aria-hidden="true">
    <path d="M258 150c0 62-46 106-108 106C88 256 40 210 40 152 40 84 94 30 160 30c34 0 64 14 84 37-18-15-42-24-67-24-56 0-99 43-99 98 0 50 38 89 87 89 48 0 85-35 85-82 0-10-1.6-19-4.8-27 4.2 8 12.8 18 12.8 29z" fill="#14484A" opacity=".14"/>
  </svg>
  <div class="wrap">
    <p class="eyebrow">${esc(page.eyebrow)}</p>
    <h1>${esc(page.h1)}</h1>
    <p class="lede">${esc(page.lede)}</p>
    <div class="hero-actions">
      <a class="btn" href="#quote">${esc(page.cta || 'Request a quote')}</a>
      <a class="quiet-link" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a>
    </div>
    <p class="trust-line">${trust}</p>
  </div>
</section>
${proseHtml(page)}
${cardsHtml(page)}
${pillsHtml(page)}
${relatedHtml(page)}
${auditHtml(page)}
${processHtml(page)}
${quoteHtml(page)}
${faqHtml(page)}
</main>
${footerHtml(allPages, page.path, quoteHref)}
<div class="call-bar" aria-label="Quick contact">
  <a class="cb-call" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a>
  <a class="cb-quote" href="#quote">Get a quote</a>
</div>
${formScript(page)}
</body>
</html>
`;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function formatDate(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!match) return String(iso || '');
  return MONTHS[Number(match[2]) - 1] + ' ' + Number(match[3]) + ', ' + match[1];
}

function documentTitle(headline) {
  const branded = headline + ' | Driftstone';
  return branded.length <= 70 ? branded : headline;
}

const BLOG_TITLE = 'Blog | Driftstone Insurance Solutions';
const BLOG_DESCRIPTION = 'Articles on California business and personal insurance from Driftstone, an independent agency in Carlsbad. New pieces will be listed here.';
const AUTHOR_LINE = 'Zach Williams, CA Lic #4168429';
const BLOG_QUOTE = '/business-insurance#quote';

const MENU_SCRIPT = `<script>
const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',String(open));
  menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
});
function closeMenu(){
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.setAttribute('aria-label','Open menu');
}
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{
  if(navLinks.classList.contains('open')&&!navLinks.contains(e.target)&&!menuBtn.contains(e.target))closeMenu();
});
</script>`;

function blogFrame(page, json, main, ogType) {
  return `<!DOCTYPE html>
<html lang="en">
${documentHead({ title: page.title, description: page.description, url: page.url, ogType: ogType || 'website', json })}
<body>
${headerHtml(page)}
${crumbHtml(page)}
${main}
${footerHtml(page.allPages, page.path, BLOG_QUOTE)}
<div class="call-bar" aria-label="Quick contact">
  <a class="cb-call" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a>
  <a class="cb-quote" href="${BLOG_QUOTE}">Get a quote</a>
</div>
${MENU_SCRIPT}
</body>
</html>
`;
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': SITE + '/#website',
    url: SITE + '/',
    name: 'Driftstone Insurance Solutions',
    publisher: { '@id': ORG_ID },
  };
}

function renderBlogIndex(published, allPages) {
  const url = SITE + '/blog';
  const posts = published.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const list = posts.length
    ? `<div class="post-list">
      ${posts.map((post) => `<a href="/blog/${post.slug}">
        <time datetime="${esc(post.date)}">${esc(formatDate(post.date))}</time>
        <strong>${esc(post.title)}</strong>
        <span>${esc(post.excerpt)}</span>
      </a>`).join('\n')}
    </div>`
    : `<div class="empty-note">
      <h2>Articles coming soon.</h2>
      <p>Notes on California coverage will be listed here as they are published. Until then, the coverage guides are the place to start.</p>
      <p class="empty-actions"><a class="btn" href="/business-insurance">Business insurance</a><a class="quiet-link" href="/personal-insurance">Personal insurance</a></p>
    </div>`;
  const main = `<main id="top">
<section class="hero">
  <div class="wrap">
    <p class="eyebrow">Driftstone</p>
    <h1>Articles from the agency.</h1>
    <p class="lede">Practical notes on California business and personal coverage, from an independent agency in Carlsbad.</p>
    ${list}
  </div>
</section>
</main>`;
  const page = {
    path: '/blog',
    url,
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    navQuoteHref: BLOG_QUOTE,
    allPages,
    crumbs: [
      { name: 'Home', href: '/' },
      { name: 'Blog' },
    ],
  };
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode(),
      websiteNode(),
      {
        '@type': ['WebPage', 'CollectionPage'],
        '@id': url + '#webpage',
        url,
        name: BLOG_TITLE,
        description: BLOG_DESCRIPTION,
        isPartOf: { '@id': SITE + '/#website' },
        about: { '@id': ORG_ID },
        breadcrumb: { '@id': url + '#breadcrumb' },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
        ],
      },
    ],
  }, null, 2);
  return blogFrame(page, json, main, 'website');
}

function renderBlogPost(post, allPages) {
  const url = SITE + '/blog/' + post.slug;
  const title = documentTitle(post.title);
  const sections = (post.sections || []).map((section) => `<h2>${esc(section.h2)}</h2>\n${section.html}`).join('\n');
  const faqs = post.faqs || [];
  const faqBlock = faqs.length
    ? `<section id="faq">
  <div class="wrap">
    <h2>Common questions</h2>
    <div class="faq">
      ${faqs.map((faq) => `<details>
        <summary>${esc(faq.q)}</summary>
        <p class="faq-a">${esc(faq.a)}</p>
      </details>`).join('\n')}
    </div>
  </div>
</section>`
    : '';
  const sources = (post.sources || []).map((source) => {
    const external = /^https?:\/\//.test(source.url);
    const rel = external ? ' rel="noopener noreferrer"' : '';
    return `<li><a href="${esc(source.url)}"${rel}>${esc(source.title)}</a></li>`;
  }).join('\n');
  const main = `<main id="top">
<article>
  <header class="article-head">
    <div class="wrap">
      <p class="eyebrow">Article</p>
      <h1>${esc(post.title)}</h1>
      <p class="byline">${AUTHOR_LINE} · <time datetime="${esc(post.date)}">${esc(formatDate(post.date))}</time></p>
    </div>
  </header>
  <div class="wrap prose">
    ${sections}
  </div>
  ${faqBlock}
  <section id="sources">
    <div class="wrap prose sources">
      <h2>Sources</h2>
      <ul>
        ${sources}
      </ul>
    </div>
  </section>
  <section id="quote">
    <div class="wrap">
      <aside class="audit-band">
        <p class="eyebrow">For your business</p>
        <h2>Request a quote, and the coverage audit.</h2>
        <p>The quote form on the business insurance page includes a checkbox for the free AI-powered coverage audit. Qualifying businesses can ask for it there. You can also call ${PHONE_DISPLAY}.</p>
        <p class="audit-actions"><a class="btn" href="${BLOG_QUOTE}">Request a quote</a><a class="quiet-link" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a></p>
      </aside>
    </div>
  </section>
</article>
</main>`;
  const graph = [
    organizationNode(),
    websiteNode(),
    {
      '@type': ['Article', 'BlogPosting'],
      '@id': url + '#article',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      url,
      mainEntityOfPage: url,
      image: SITE + '/public/og-image.png',
      author: {
        '@type': 'Person',
        name: 'Zach Williams',
        identifier: '4168429',
        description: AUTHOR_LINE,
      },
      publisher: { '@id': ORG_ID },
      citation: (post.sources || []).map((source) => ({
        '@type': 'CreativeWork',
        name: source.title,
        url: source.url,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': url + '#webpage',
      url,
      name: title,
      description: post.description,
      isPartOf: { '@id': SITE + '/#website' },
      about: { '@id': ORG_ID },
      breadcrumb: { '@id': url + '#breadcrumb' },
    },
  ];
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': url + '#faq',
      url: url + '#faq',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    });
  }
  const page = {
    path: '/blog/' + post.slug,
    url,
    title,
    description: post.description,
    navQuoteHref: BLOG_QUOTE,
    allPages,
    crumbs: [
      { name: 'Home', href: '/' },
      { name: 'Blog', href: '/blog' },
      { name: post.title },
    ],
  };
  return blogFrame(page, JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2), main, 'article');
}

module.exports = {
  SITE,
  renderPage,
  renderBlogIndex,
  renderBlogPost,
  footerHtml,
  organizationNode,
  esc,
};
