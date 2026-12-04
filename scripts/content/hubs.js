// Business hub, Carlsbad / North County page, and personal-lines hub.

const SITE = 'https://driftstoneinsurance.com';

function page(partial) {
  return Object.assign(
    {
      url: SITE + partial.path,
      form: 'business',
      trust: ['Independent agency', 'Multiple A-rated carriers', 'Quotes usually within one business day'],
    },
    partial
  );
}

const businessHub = page({
  path: '/business-insurance',
  group: 'business',
  navLabel: 'California business insurance',
  title: 'California Business Insurance | Driftstone Insurance',
  description:
    'Independent business insurance for California companies. General liability, workers’ comp, auto, property, and more — shopped with A-rated carriers.',
  eyebrow: 'California business insurance',
  h1: 'Business insurance for California companies.',
  lede:
    'Coverage built around how your company actually operates — contracts, people, vehicles, property, and plans. Driftstone is an independent agency in the Carlsbad area. We compare multiple A-rated carriers, and we work for you.',
  cta: 'Get a business quote',
  serviceName: 'California business insurance',
  pageLabel: 'Business insurance hub',
  quoteEyebrow: 'Get a business quote',
  quoteTitle: 'Tell us what the business has to protect.',
  quoteLede:
    'Three steps, no pressure. Qualifying businesses can add a free AI-powered coverage audit. You can also call 442-359-5632.',
  cardsTitle: 'Lines we place, one at a time.',
  cardsLede:
    'Not every business needs every line. Start with the one a contract, a lease, or a license is asking about, then build from there.',
  cards: [
    { href: '/business-insurance/general-liability', title: 'General liability', text: 'Third-party injury and property damage — the coverage most contracts ask for first.' },
    { href: '/business-insurance/workers-compensation', title: "Workers' compensation", text: 'Required for California employers with employees, including a business with one.' },
    { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'Vehicles the business owns or uses, from one work truck to a small fleet.' },
    { href: '/business-insurance/business-owners-policy', title: "Business owner's policy", text: 'General liability and property packaged together when the class of business qualifies.' },
    { href: '/business-insurance/professional-liability', title: 'Professional liability / E&O', text: 'A specialty we place often, when a client says your work or advice caused a financial loss.' },
    { href: '/business-insurance/cyber-liability', title: 'Cyber liability', text: 'Breach response, ransomware, and funds-transfer fraud, including smaller firms that hold client data.' },
    { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'Buildings, equipment, inventory, and the income lost while repairs get made.' },
    { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'Higher liability limits above the policies a contract already requires underneath.' },
  ],
  pillsTitle: 'Industries, including two we feature.',
  pillsNote:
    'Professional liability and assisted living / senior care are specialties we know well. They sit beside a broad book — trades, restaurants, shops, offices, property, and transportation — not in place of it. <a href="/personal-insurance">Personal insurance</a> for home, auto, and umbrella is part of the same agency.',
  pills: [
    { href: '/industries/contractors', label: 'Contractors and trades' },
    { href: '/industries/restaurants', label: 'Restaurants' },
    { href: '/industries/retail', label: 'Retail' },
    { href: '/industries/professional-services', label: 'Professional services' },
    { href: '/industries/real-estate', label: 'Real estate and property managers' },
    { href: '/industries/transportation', label: 'Transportation' },
    { href: '/industries/assisted-living', label: 'Assisted living and senior care' },
  ],
  relatedTitle: 'Where to go next',
  related: [
    { href: '/business-insurance/carlsbad', title: 'Carlsbad and North County', text: 'Local businesses, from the coast inland, with the same statewide license.' },
    { href: '/business-insurance/professional-liability', title: 'Professional liability', text: 'E&O for advice and services, including how it differs from general liability.' },
    { href: '/industries/assisted-living', title: 'Assisted living and senior care', text: 'Professional liability, abuse and molestation, general liability, property, and workers’ comp.' },
    { href: '/personal-insurance', title: 'Home, auto, and umbrella', text: 'Personal lines for households, including bundles, shopped the same independent way.' },
  ],
  sections: [
    {
      h2: 'A program is a set of answers, not a package pulled off a shelf.',
      html: `<p>California businesses get asked for insurance by landlords, general contractors, cities, lenders, and clients long before anyone sits down to read a policy. The request is usually a certificate and a set of limits. The useful question is narrower: which loss is this business actually exposed to, and which contract is forcing the limit?</p>
      <p><a href="/business-insurance/general-liability">General liability</a> answers for injury and damage you cause to other people. <a href="/business-insurance/commercial-property">Commercial property</a> answers for the building, the equipment, and the inventory. <a href="/business-insurance/workers-compensation">Workers’ compensation</a> answers for employees, and in California that obligation shows up as soon as you have one. <a href="/business-insurance/commercial-auto">Commercial auto</a> answers for vehicles used in the business. A <a href="/business-insurance/business-owners-policy">business owner’s policy</a> can wrap liability and property together when the class of business is eligible. <a href="/business-insurance/professional-liability">Professional liability</a>, <a href="/business-insurance/cyber-liability">cyber</a>, and a <a href="/business-insurance/commercial-umbrella">commercial umbrella</a> answer questions the base policies often leave open.</p>
      <p>Driftstone builds that list with you. We do not start from a menu and check every box. We start from the work, the lease, and the people, then we say which lines apply and which ones do not.</p>`,
    },
    {
      h2: 'What contracts, leases, and licenses tend to require.',
      html: `<p>A commercial lease in California often asks for liability limits, sometimes an additional insured endorsement, and proof that property insurance covers the tenant’s improvements or the landlord’s building. A general contractor’s subcontract often asks for liability, workers’ compensation, auto, and a waiver of subrogation, with limits written into the agreement. A professional services contract often asks for errors and omissions on top of general liability, because a slip-and-fall policy does not respond to a claim that your advice cost the client money.</p>
      <p>Licenses add their own items. Contractors deal with the Contractors State License Board bond. Residential care facilities for the elderly answer to Community Care Licensing and need a different conversation about <a href="/industries/assisted-living">professional liability and abuse and molestation</a>. None of those documents are a coverage form. They are a request. The policy still has to be able to do what the certificate implies, which is why we read both.</p>
      <p>If you already carry insurance, a review is part of the work. We look for classifications that no longer match the operation, limits that have not kept up with payroll or revenue, and additional-insured wording a new contract requires that the current form does not provide. You get a plain-English read whether or not you move the policy.</p>`,
    },
    {
      h2: 'Why the agency is independent, and why that shows up at renewal.',
      html: `<p>The owner of Driftstone spent four years at a captive agency, appointed with a single carrier, before opening an independent practice. Captive work is a real education in how one company’s appetite and forms behave. It is a poor fit for a client whose risk that company does not want this year. Independence means the quote goes to multiple A-rated carriers. The options come back side by side, usually within one business day, in language you can use with a landlord or a partner.</p>
      <p>The same independence is the renewal process. Markets in California change. A carrier that wanted restaurants, habitational property, or coastal wind and wildfire exposure last year may not want it at the next anniversary. Driftstone re-shops the program at each renewal. If the account needs to move, you keep the agency. Loyalty sits with the client, not with the company that issued the policy.</p>
      <p>That is also why the process only has three steps, and none of them is a pitch. You tell us what you are protecting. We shop it. You choose, and we handle certificates, changes, and the next renewal. There is no quota to place you with a house company, because there isn’t one.</p>
      <p class="callout">Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a quote</a>. Qualifying businesses can add the free AI-powered coverage audit on the form. We are based in the <a href="/business-insurance/carlsbad">Carlsbad and North County</a> area and licensed for all of California, license #4168429.</p>`,
    },
    {
      h2: 'Specialties inside a broad practice.',
      html: `<p>Two areas come up often enough to say so plainly. Professional liability — errors and omissions for consultants, agencies, real estate professionals, and other people whose product is their work — is a regular part of the book, not a side note. So is insurance for <a href="/industries/assisted-living">assisted living and senior care</a>, where general liability, property, workers’ compensation, professional liability, and abuse and molestation coverage have to be asked about on purpose. Many general liability forms limit or exclude abuse and molestation. Assuming it is “included” is how communities get surprised.</p>
      <p>Those specialties do not shrink the rest of the agency. We write <a href="/industries/contractors">contractors and trades</a>, <a href="/industries/restaurants">restaurants</a>, <a href="/industries/retail">retail</a>, <a href="/industries/professional-services">professional services</a>, <a href="/industries/real-estate">landlords and property managers</a>, and <a href="/industries/transportation">transportation</a>. Households that need <a href="/personal-insurance">home, auto, and umbrella</a> coverage are welcome in the same conversation. A personal auto policy used for deliveries, or a homeowners policy used for a rental, often sits in the gap between the two.</p>`,
    },
  ],
  faqs: [
    {
      q: 'What insurance does a California business actually need?',
      a: 'If you have employees, California generally requires workers’ compensation, even for one employee. Beyond that, the requirements usually come from a lease, a client contract, a license, or a lender. General liability is the line most of those documents ask for first. Property, commercial auto, professional liability, and higher umbrella limits depend on what the business does. A quote conversation sorts the list against your operation rather than against a generic checklist.',
    },
    {
      q: 'What is the free AI-powered coverage audit?',
      a: 'Qualifying businesses that already have policies can request a free AI-powered coverage audit with a quote. It compares the coverage you described with the operations you described and flags questions worth asking — possible gaps, overlaps, and limits that may not match a contract. It is a starting point for a conversation with Driftstone. It is not a coverage opinion, not a legal review, and not a substitute for the policy forms.',
    },
    {
      q: 'Can you issue certificates when a client or landlord asks?',
      a: 'Yes. A certificate of insurance is the one-page document people use as proof that coverage is in force. We issue certificates for clients, including additional-insured requests when the policy can support them. If a contract asks for wording the form does not provide, we will say so before you rely on the certificate.',
    },
    {
      q: 'Will you review a policy I already have?',
      a: 'Yes. A review looks for classifications that do not match the work, limits that have not kept up with the business, and missing pieces a new contract requires. You get a plain-English read on where you stand. Moving the policy is a separate decision, and we re-shop at renewal either way.',
    },
    {
      q: 'Do you only work with businesses in North County?',
      a: 'No. Driftstone is based in the Carlsbad area of North County San Diego and is licensed throughout California. North County businesses are a natural fit because we are here. Companies elsewhere in the state are part of the same practice. We do not place coverage for businesses outside California.',
    },
  ],
});

const carlsbad = page({
  path: '/business-insurance/carlsbad',
  group: 'place',
  navLabel: 'Carlsbad and North County',
  title: 'Carlsbad & North County Business Insurance | Driftstone',
  description:
    'Business insurance for Carlsbad and North County San Diego, from an independent agency licensed statewide. Quotes usually within one business day.',
  eyebrow: 'Carlsbad and North County San Diego',
  h1: 'Business insurance in Carlsbad and North County.',
  lede:
    'Driftstone is an independent agency in the Carlsbad area. We insure local companies and, with the same California license, businesses across the state. The advice does not change with the city. The exposure sometimes does.',
  cta: 'Request a local quote',
  serviceName: 'Carlsbad and North County San Diego business insurance',
  pageLabel: 'Carlsbad and North County business insurance',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Business insurance', href: '/business-insurance' },
    { name: 'Carlsbad and North County' },
  ],
  relatedTitle: 'Coverage behind the local page',
  related: [
    { href: '/business-insurance', title: 'California business insurance', text: 'The hub for how a commercial program is built, line by line.' },
    { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'Buildings, tenant improvements, and business income from coast to inland.' },
    { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'Work trucks and delivery vehicles on North County roads and beyond.' },
    { href: '/industries/restaurants', title: 'Restaurants', text: 'A real part of the coastal and village economy, with liquor and property questions of their own.' },
  ],
  sections: [
    {
      h2: 'Based in the Carlsbad area, licensed for the state.',
      html: `<p>Driftstone Insurance Solutions is an independent agency in the Carlsbad area of North County San Diego. California license #4168429. The phone is <a href="tel:+14423595632">442-359-5632</a>. We do not publish a street address. Quote work happens by conversation, certificate, and renewal. If you are in Carlsbad, we are local. Oceanside, Encinitas, Vista, San Marcos, Escondido, Solana Beach, Del Mar, Poway, Fallbrook, and the rest of North County are the same practice. So is the rest of California. The license does not stop at the county line.</p>
      <p>North County is not one risk. A café in the Carlsbad village, a contractor yard in Vista, a professional office in San Marcos, a retailer near the coast, and a property manager with buildings in Escondido do not belong on the same application. What they share is a market that has gotten pickier about California property, habitational schedules, and commercial auto. An independent agency can take the same account to more than one A-rated carrier. A captive appointment cannot.</p>`,
    },
    {
      h2: 'What changes between the coast and inland North County.',
      html: `<p>Coastal Carlsbad, Oceanside, Encinitas, and Del Mar bring tenant improvements in older buildings, restaurant equipment, foot traffic, and the ordinary coastal questions about water and wind that a property form has to answer in writing. Inland Vista, San Marcos, and Escondido add brush and wildfire as an underwriting topic for buildings and for the houses a landlord or a homeowner still needs. We do not treat “North County” as a single rating territory in a brochure. Carriers do not either. The application asks where the building sits, what it is made of, and how the business uses it.</p>
      <p><a href="/business-insurance/commercial-property">Commercial property</a> and a <a href="/business-insurance/business-owners-policy">business owner’s policy</a> are the usual starting points for a shop or an office. <a href="/industries/contractors">Contractors</a> working remodels from La Costa to Oceanside are more often on separate <a href="/business-insurance/general-liability">general liability</a>, <a href="/business-insurance/workers-compensation">workers’ compensation</a>, <a href="/business-insurance/commercial-auto">commercial auto</a>, and tools coverage, because a package policy frequently will not pick up job-site work. <a href="/industries/restaurants">Restaurants</a> along the coast add liquor liability when alcohol is served, spoilage, and a landlord certificate. <a href="/industries/professional-services">Professional firms</a> — designers, consultants, agencies, bookkeepers — need <a href="/business-insurance/professional-liability">professional liability</a> that a general liability policy will not imitate.</p>
      <p>Commuting patterns matter for auto. A work truck that lives in Carlsbad and spends the day on job sites across the county is a commercial auto exposure even if it is titled to an individual. A personal auto policy often limits business use. We would rather sort that out before a claim than after one.</p>`,
    },
    {
      h2: 'The businesses we sit down with here.',
      html: `<p>The local economy is a mix, and the agency is built to match it. Trades and small general contractors. Restaurants, cafés, and caterers. Retail shops that also ship. Landlords and <a href="/industries/real-estate">property managers</a> with one building or a small portfolio. Consultants and other professional services. Delivery and light <a href="/industries/transportation">transportation</a>. And, as a specialty rather than the whole practice, <a href="/industries/assisted-living">assisted living and senior care</a>, where professional liability, abuse and molestation, general liability, property, and workers’ compensation all need to be on the list.</p>
      <p>Homeowners, drivers, and families in the same cities can use the <a href="/personal-insurance">personal insurance</a> side of the agency for home, auto, and umbrella bundles. A business owner is often both. The homeowners policy on a house in Carlsbad does not become a landlord policy because a room was rented, and it does not become commercial property because a client visits a home office. We keep those contracts separate on purpose.</p>`,
    },
    {
      h2: 'How a local independent agency shops a statewide market.',
      html: `<p>The owner spent four years at a captive agency before opening Driftstone. One carrier’s appetite is a real constraint. In a county where property and auto placements move around, that constraint shows up as a non-renewal or a quote that never quite fit the class of business. Independence is the alternative: multiple A-rated carriers, a recommendation explained side by side, and a re-shop at every renewal. You are not asked to be loyal to a logo. The agency’s loyalty runs the other direction.</p>
      <p>The path is the same three steps we use everywhere in California, and it is deliberately low pressure. Tell us what you are protecting — the operation, the address, the vehicles, the employees, the contract that asked for a certificate. We shop the market and come back, usually within one business day, with what is available and what is not. You choose. We bind, issue certificates, and put the renewal on the calendar so it gets shopped again instead of rubber-stamped.</p>
      <p>Qualifying businesses that already have coverage can add a free AI-powered coverage audit to the quote request. It is a structured look at how the policies you carry line up with the work you described. It raises questions. It does not replace reading the forms with a person.</p>
      <p class="callout">If you are in Carlsbad or anywhere else in California, <a href="#quote">request a quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. The broader map of lines lives on the <a href="/business-insurance">California business insurance</a> page.</p>`,
    },
  ],
  faqs: [
    {
      q: 'Do I have to be located in Carlsbad to work with Driftstone?',
      a: 'No. The agency is based in the Carlsbad area of North County San Diego and is licensed to work with businesses and families throughout California. North County is home. It is not a boundary. We do not place coverage outside California.',
    },
    {
      q: 'Which North County communities do you work with?',
      a: 'Carlsbad, Oceanside, Encinitas, Vista, San Marcos, Escondido, Solana Beach, Del Mar, Poway, Fallbrook, and the surrounding communities are all part of the local book. The application still depends on the specific location, especially for property. Being nearby does not mean every building is eligible with every carrier.',
    },
    {
      q: 'Is there a street address I should visit?',
      a: 'We do not list a public street address. Quote conversations, certificate requests, and renewals happen by phone, email, and the form on this site. Call 442-359-5632 or email zach@driftstoneinsurance.com.',
    },
    {
      q: 'Can you insure both my business and my home?',
      a: 'Yes. Business insurance and personal insurance are separate policies, often with different carriers, and they can be handled by the same agency. Many North County clients have a company and a household. Tell us about both so a vehicle or a property does not end up on the wrong contract.',
    },
    {
      q: 'How fast can a Carlsbad business get options?',
      a: 'Quotes usually come back within one business day. A placement that needs loss runs, a property supplemental, or a workers’ compensation payroll split can take longer because the carrier is waiting on information, not because the request is sitting in a queue.',
    },
  ],
});

const personal = page({
  path: '/personal-insurance',
  group: 'personal',
  form: 'personal',
  navLabel: 'Home, auto, and umbrella',
  title: 'Home, Auto & Umbrella Insurance in California | Driftstone',
  description:
    'Independent home, auto, and umbrella insurance for California households. Bundles shopped with multiple A-rated carriers, usually within one business day.',
  eyebrow: 'Personal insurance in California',
  h1: 'Home, auto, and umbrella insurance.',
  lede:
    'California personal insurance is a tight market. Carriers are selective, and a household that was easy to insure a few years ago may not be. An independent agency can take the same home and the same drivers to more than one company.',
  cta: 'Request a personal quote',
  serviceName: 'California home, auto, and umbrella insurance',
  pageLabel: 'Personal insurance hub',
  trust: ['Independent agency', 'Multiple A-rated carriers', 'Home, auto, and umbrella'],
  quoteEyebrow: 'Request a personal quote',
  quoteTitle: 'Tell us about the household.',
  quoteLede:
    'Home, auto, umbrella, or a bundle. No obligation, and usually a response within one business day. You can also call 442-359-5632.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Personal insurance' },
  ],
  relatedTitle: 'If the household includes a business',
  related: [
    { href: '/business-insurance', title: 'California business insurance', text: 'The commercial hub, for when a personal policy is the wrong contract.' },
    { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'Work trucks and delivery use that a personal auto policy may exclude.' },
    { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'Higher limits for a business, which are not the same policy as a personal umbrella.' },
    { href: '/industries/real-estate', title: 'Landlords and property managers', text: 'Rental property is often a commercial or landlord form, not a homeowners policy.' },
  ],
  sections: [
    {
      h2: 'Home insurance when the market is selective.',
      html: `<p id="home">A California homeowners policy is still the contract that responds to the house, your belongings, liability on the premises, and, when you add it, the cost of living elsewhere after a covered loss. Condos, renters, and landlord policies are relatives with different jobs. A condo form is built around the unit and the association’s master policy. A renters form does not cover the building. A landlord form is for a property you do not live in. Using a homeowners policy for a rental, or a renters policy for a house you own, is a mismatch we would rather catch at the quote.</p>
      <p>Wildfire has changed what carriers will write and where. Some homes, especially in brushier parts of the county and the state, are difficult to place in the standard market. When an admitted homeowners policy is not available, the honest conversation includes the California FAIR Plan as a residual option and a separate policy for perils the FAIR Plan does not cover. Driftstone will tell you whether a market we have can write the home. We will not invent an appointment we do not have, and we will not promise a price.</p>
      <p>Roof, updates, dogs, pools, and any business in the house move a quote. A home office with visiting clients or stored inventory belongs in a <a href="/business-insurance">business insurance</a> conversation, not only on a homeowners form.</p>`,
    },
    {
      h2: 'Auto insurance for the way the household actually drives.',
      html: `<p id="auto">Personal auto covers the listed drivers and the listed vehicles for liability, and for physical damage when you buy it. California’s financial responsibility law is the floor, not a recommendation. Liability limits that barely meet the law are often too thin for a household that also owns a home. An at-fault injury can reach past the auto policy into personal assets. That is the reason an <a href="#umbrella">umbrella</a> sits in the same quote instead of as an afterthought.</p>
      <p>Use is the question people skip. Commuting is one thing. Delivering goods, hauling tools to job sites for pay, or letting employees drive the car is another. Many personal auto policies limit or exclude business use. A contractor’s truck and a restaurant’s delivery car are <a href="/business-insurance/commercial-auto">commercial auto</a> conversations. Tell us how the vehicle is used. We would rather place it on the contract that matches the use than discover the exclusion after a crash.</p>
      <p>Drivers, garaging ZIP code, annual mileage, and prior coverage all belong on the application. A young driver, a new resident, or a lapse in coverage changes the markets that will offer a policy. We shop more than one A-rated carrier because those appetites are not the same.</p>`,
    },
    {
      h2: 'Umbrella insurance, and what a bundle is for.',
      html: `<p id="umbrella">A personal umbrella adds liability limits above homeowners and auto. It is not a standalone policy, and it is not a commercial umbrella. The umbrella carrier sets minimum underlying limits on the home and auto policies. If those underlying limits drop at renewal — because someone changed a policy without checking — the umbrella can fail to respond the way you expected. When we re-shop a household, we check the stack, not just the auto premium.</p>
      <p>Bundling home and auto, and often the umbrella, with one carrier can make that stack easier to keep intact. It can also open credits a monoline policy does not. We do not quote a percentage saved, because the credit depends on the carrier and the account, and sometimes the better structure is a home with one company and an auto with another, with an umbrella that will accept both. Independence is the ability to show you that comparison instead of defending a single brand.</p>
      <p>Boat, RV, and a single rental can be added when they belong. A multi-unit building belongs on the <a href="/industries/real-estate">real estate</a> page, not on a homeowners form.</p>`,
    },
    {
      h2: 'The same independent process, on the personal side.',
      html: `<p>Driftstone’s owner spent four years at a captive agency before going independent. On the personal side that experience is specific. One carrier’s homeowners or auto appetite is not the market. In a state where new business is regularly declined for reasons that have nothing to do with how carefully you drive, access to more than one A-rated company is the practical advantage. We re-shop at renewal for the same reason. A price that was fair last year may not be fair when the carrier re-rates the ZIP code.</p>
      <p>The process is three steps and it is not a pressure close. Tell us about the home, the drivers, and the limits you want to protect. We shop and explain the options, usually within one business day. You choose. We handle the paperwork and the renewal. If you also own a company, say so. Qualifying businesses can request a free AI-powered coverage audit on the <a href="/business-insurance#audit">business insurance</a> side so a personal policy is not quietly being asked to cover a commercial exposure.</p>
      <p class="callout">Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a personal quote</a>. We are based in the Carlsbad area of North County San Diego and serve households throughout California.</p>`,
    },
  ],
  faqs: [
    {
      q: 'Can you bundle home and auto in California?',
      a: 'Often, yes. Many carriers prefer a home and auto account together and will write an umbrella over both. Some households are better with the home at one company and the auto at another, if a single carrier will not take both. We quote the structure that the markets will actually offer and explain the tradeoff. A bundle is a tool, not a rule.',
    },
    {
      q: 'What is the difference between a personal umbrella and extra auto liability?',
      a: 'Raising auto liability limits protects you against an auto claim up to those limits. A personal umbrella sits above auto and homeowners liability and usually offers a higher total limit for a premium that is often modest relative to the limit. The umbrella carrier will require the underlying policies to meet minimum limits. Those minimums vary, so we confirm them before you rely on the umbrella.',
    },
    {
      q: 'Will a homeowners policy cover a rental or a home business?',
      a: 'A standard homeowners policy is written for a home you live in. Renting the house to someone else, or running a business with clients, inventory, or employees there, is often excluded or sharply limited. Landlord and business policies exist for those exposures. Tell us what is actually happening at the address.',
    },
    {
      q: 'What if my home is hard to insure because of wildfire?',
      a: 'Some California homes are declined by standard carriers because of wildfire exposure. Options can include other admitted markets or, when those are not available, the California FAIR Plan plus a companion policy for perils the FAIR Plan does not cover. Availability depends on the property. We will tell you what we can place and what we cannot.',
    },
    {
      q: 'Do you insure people outside North County San Diego?',
      a: 'Yes. The agency is based in the Carlsbad area and is licensed in California. Households elsewhere in the state can request a quote. We do not write personal lines outside California.',
    },
  ],
});

module.exports = [businessHub, carlsbad, personal];
