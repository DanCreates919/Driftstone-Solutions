// Industry landing pages. Assisted living and professional services are featured, not the whole book.

const SITE = 'https://driftstoneinsurance.com';

function page(partial) {
  return Object.assign(
    {
      url: SITE + partial.path,
      form: 'business',
      group: 'industry',
      trust: ['Independent agency', 'Multiple A-rated carriers', 'No-pressure quotes'],
      crumbs: [
        { name: 'Home', href: '/' },
        { name: 'Business insurance', href: '/business-insurance' },
        { name: partial.crumb },
      ],
    },
    partial
  );
}

module.exports = [
  page({
    crumb: 'Contractors and trades',
    path: '/industries/contractors',
    navLabel: 'Contractors and trades',
    title: 'Contractor Insurance in California | Driftstone',
    description:
      'Insurance for California contractors and trades: liability, workers’ comp, auto, and tools. Independent quotes from A-rated carriers, usually within one business day.',
    eyebrow: 'Contractors and trades',
    h1: 'Insurance for contractors and trades.',
    lede:
      'Electricians, plumbers, HVAC companies, remodelers, and other licensed trades in California get asked for the same stack of policies on every job. The stack is predictable. The class code and the subcontractors are not.',
    cta: 'Get a contractor quote',
    serviceName: 'Contractor and trades insurance',
    pageLabel: 'Contractors and trades',
    relatedTitle: 'The lines job sites ask for',
    related: [
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'Ongoing and completed operations, additional insureds, and waivers.' },
      { href: '/business-insurance/workers-compensation', title: "Workers' compensation", text: 'Required once you have employees, and a certificate item on most subcontracts.' },
      { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'The truck that carries the crew and the tools.' },
      { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'The higher limit written into larger subcontracts.' },
    ],
    sections: [
      {
        h2: 'The policies a subcontract actually names.',
        html: `<p>A California subcontract tends to ask for <a href="/business-insurance/general-liability">general liability</a> with completed operations, <a href="/business-insurance/workers-compensation">workers’ compensation</a>, <a href="/business-insurance/commercial-auto">commercial auto</a>, and often a <a href="/business-insurance/commercial-umbrella">umbrella</a>. It also asks for the general contractor and the owner to be additional insureds, for the coverage to be primary and noncontributory, and for a waiver of subrogation. Those are endorsements, not sentences on a certificate. Driftstone reads the insurance section and quotes what the form can support.</p>
        <p>General liability for a trade is about the work, including after you leave. A leak that shows up next month is a completed-operations question. Classification has to match the license and the work: a plumber who also does fire sprinklers, or a handyman who is pulling permits as a licensed contractor, should not be squeezed into a class that makes the premium pretty and the claim uncovered. Residential and commercial work are not always the same appetite. Say which you do.</p>`,
      },
      {
        h2: 'People, trucks, and tools.',
        html: `<p>Employees trigger workers’ compensation in California, including a single employee. So do uninsured subcontractors, at audit, if you cannot show their certificates. Collect the certificates before they start, not after the carrier asks. Class codes follow the field work. Putting installers in a clerical code is an audit invoice waiting to happen.</p>
        <p>The truck is commercial auto if it is how the crew gets to jobs and how tools move. A personal auto policy often excludes that use. Tools and equipment that leave the shop are inland marine — contractors’ equipment — not the auto policy and often not a premises-only property form. Installation floater coverage addresses materials in transit or installed and not yet accepted. If you stage equipment at a job, say so.</p>
        <p>Licensed contractors in California also carry a license bond. The amount and the form are set by the Contractors State License Board and can change, so we confirm the current requirement when a bond is part of the quote rather than quoting a number from memory on a webpage. A license bond is not liability insurance. It is a bond. Clients sometimes confuse the two. We will not.</p>`,
      },
      {
        h2: 'Why a package policy often is not the answer.',
        html: `<p>A <a href="/business-insurance/business-owners-policy">business owner’s policy</a> is built for shops and offices. Many carriers will not offer one to a contractor, and forcing the work into a premises form is how completed operations and subcontractors get mishandled. We start with separate liability, comp, auto, and equipment. If a light service class truly qualifies for a package, we will show it. Most job-site accounts do not.</p>
        <p>New ventures are placeable and they are underwritten honestly. No prior insurance, no loss runs, and a new license are facts. They change which markets will quote. They do not need to be hidden. A contractor who has been with a captive carrier and is non-renewed because that one company left the class is a common call. Independence exists for that moment.</p>`,
      },
      {
        h2: 'How Driftstone works a trade account.',
        html: `<p>The owner spent four years at a captive agency before opening Driftstone. Trades are exactly where a single carrier’s appetite gets uncomfortable: one company wants plumbers and not roofers, or wants you until a loss and then does not. We shop multiple A-rated carriers, explain the options in plain English, and re-shop at each renewal. Quotes usually come back within one business day when the payroll, the license class, and the vehicles are known. You choose. We issue the certificates the general contractor is waiting on.</p>
        <p>The three steps are the whole pitch. Tell us the trade, the territory, and the contract if you have one. We shop. You bind what fits. Qualifying businesses can add the free AI-powered coverage audit if you already have policies and want a check against the subcontract you are about to sign. It raises questions. It does not replace the forms.</p>
        <p class="callout">Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a contractor quote</a>. We are in the <a href="/business-insurance/carlsbad">Carlsbad and North County</a> area and licensed throughout California.</p>`,
      },
    ],
    faqs: [
      {
        q: 'What insurance does a California contractor need to pull a job?',
        a: 'Most general contractors ask for general liability, workers’ compensation if you have employees, and auto, often with additional insured wording and a waiver of subrogation. Larger jobs add an umbrella. Your license also requires a contractor license bond through the Contractors State License Board. The subcontract in your hand is the list that matters for that job.',
      },
      {
        q: 'Does general liability cover my tools?',
        a: 'No. General liability covers damage you cause to other people and their property. Your tools and equipment need a contractors’ equipment or inland marine form, especially if they leave the shop or stay in a truck overnight.',
      },
      {
        q: 'I use subs who have their own insurance. Am I done?',
        a: 'You still need your own policies for your work and your employees. Subs’ insurance protects you only to the extent their policies and certificates actually cover the job, and an audit can charge you for subs who cannot prove workers’ compensation. Keep certificates on file.',
      },
      {
        q: 'Can you insure a new contractor with no loss history?',
        a: 'Often, yes, with markets that write new ventures. Expect to describe the work, the experience of the owners, and the license. The price and the available limits will reflect that the account is new. We will not dress a new venture up as an established firm.',
      },
      {
        q: 'Do you write bonds and insurance together?',
        a: 'When a license bond or a contract bond is part of what you need, we will say whether we can place it with the insurance. A bond is not a policy. If a bid bond or performance bond is outside what we place, we will tell you rather than imply the insurance quote includes it.',
      },
    ],
  }),

  page({
    crumb: 'Restaurants',
    path: '/industries/restaurants',
    navLabel: 'Restaurants',
    title: 'Restaurant Insurance in California | Driftstone',
    description:
      'Restaurant insurance in California: property, liability, liquor, workers’ comp, and spoilage. An independent agency comparing A-rated carriers.',
    eyebrow: 'Restaurants and food service',
    h1: 'Restaurant insurance in California.',
    lede:
      'A restaurant is a property risk, a people risk, and, if you serve alcohol, a liquor risk — often inside a lease that wants a certificate before you get the keys. The coverage has to match the kitchen you actually run.',
    cta: 'Get a restaurant quote',
    serviceName: 'Restaurant insurance',
    pageLabel: 'Restaurants',
    relatedTitle: 'Lines that show up in a restaurant quote',
    related: [
      { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'Equipment, tenant improvements, and business income after a fire or a breakdown.' },
      { href: '/business-insurance/workers-compensation', title: "Workers' compensation", text: 'Kitchens and dining rooms are employers. California comp applies.' },
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'Guests, sidewalks, and the certificate the landlord requested.' },
      { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'Delivery drivers, whether the car is yours or theirs.' },
    ],
    sections: [
      {
        h2: 'Property, equipment, and the income that stops when the kitchen does.',
        html: `<p>Restaurant property is equipment-heavy and lease-sensitive. Hoods, walk-ins, ranges, furniture, and tenant improvements need limits based on replacement cost, not on what you paid a used-equipment dealer five years ago. The lease may make the landlord’s building their policy and your build-out yours. Read that section before you insure the wrong thing. <a href="/business-insurance/commercial-property">Commercial property</a> and, when the carrier will offer it, a <a href="/business-insurance/business-owners-policy">business owner’s policy</a> are the two shapes. Many carriers are cautious about commercial cooking. A declined BOP is common and not the end of the quote. We place the property on a form that will take the cooking exposure.</p>
        <p>Business income matters because a closed dining room has rent and payroll that do not pause. Spoilage coverage addresses food lost when refrigeration fails. Equipment breakdown addresses the mechanical failure that a basic property form may exclude. Grease fires are an underwriting topic and a housekeeping topic. We will ask about hood cleaning. Carriers ask too.</p>`,
      },
      {
        h2: 'Guests, alcohol, and the landlord.',
        html: `<p><a href="/business-insurance/general-liability">General liability</a> is the guest who slips, the delivery that damages a neighboring suite, and the certificate your landlord wants with additional insured status. Limits in restaurant leases are often specific. Send the exhibit. If you serve alcohol, liquor liability is a separate question. Some forms include it. Many do not, or they exclude it the moment a charge is made for drinks. A beer and wine license and a full bar are not the same submission. Catering alcohol at off-site events is a third version. Say which one you are.</p>
        <p>Food-borne illness allegations sit in a difficult place between liability and specialty forms. Do not assume a standard liability policy treats a contamination claim the way it treats a slip. We will look at the form you are offered and tell you what it leaves out. We will not invent a product name to sound thorough.</p>`,
      },
      {
        h2: 'Employees and delivery.',
        html: `<p>Restaurants employ people, often with turnover, tips, and more than one class of work between the kitchen and the floor. <a href="/business-insurance/workers-compensation">Workers’ compensation</a> is required in California once you have employees. Payroll by class, including an honest treatment of tips if the carrier’s rules require it, is what makes the audit survivable. We would rather set it up correctly than reconcile it in a panic.</p>
        <p>Delivery is an auto problem. A restaurant car that runs orders is <a href="/business-insurance/commercial-auto">commercial auto</a>. Employees using their own cars are a hired and non-owned exposure on top of whatever their personal policies say — and personal policies often exclude delivery. Third-party delivery apps do not automatically make the exposure disappear. Ask how the order gets to the guest. If the answer is “our people, our cars,” insure it that way.</p>`,
      },
      {
        h2: 'An independent quote, then a renewal that gets looked at.',
        html: `<p>Restaurant markets in California are selective about cooking, older buildings, and loss history. A captive agency can offer the one carrier it has, and that carrier may not want kitchens this year. Driftstone shops multiple A-rated carriers. The owner spent four years captive before going independent, and renewals get re-shopped so a non-renewal is not the first time you hear that the market moved. Quotes usually come back within one business day once we have the address, the sales, the payroll, and whether you serve alcohol.</p>
        <p>Three steps, no pressure. Tell us the concept and the lease. We shop. You choose, and we handle the landlord’s certificate. Qualifying restaurants that already have a stack of policies can add the free AI-powered coverage audit — useful when liquor, delivery, and property were bought in different years and nobody has read them together.</p>
        <p class="callout"><a href="#quote">Request a restaurant quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. North County details are on the <a href="/business-insurance/carlsbad">Carlsbad page</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Does a restaurant need liquor liability?',
        a: 'If you sell or serve alcohol, you should ask for it specifically. Many general liability forms exclude liquor once you are in the business of serving it. Beer and wine, a full bar, and catering alcohol off-site can be underwritten differently. Tell us which license you hold.',
      },
      {
        q: 'Will a business owner’s policy cover a commercial kitchen?',
        a: 'Sometimes, for lighter cooking. Many carriers decline BOPs for restaurants because of fire exposure and want a different property form. We check eligibility instead of assuming a package is available. If it is not, we quote property and liability separately.',
      },
      {
        q: 'Are delivery drivers covered by the restaurant’s insurance?',
        a: 'Only if the auto coverage includes the vehicles and the drivers. Employees using personal cars need a hired and non-owned liability conversation, and their own policies may exclude delivery. App-based delivery is a different arrangement. Describe how food actually leaves the building.',
      },
      {
        q: 'What should I send for a quote?',
        a: 'The address, roughly what you cook, annual sales, payroll, whether you serve alcohol, and the insurance section of the lease if a landlord is waiting. Loss information helps if you have been insured before. With that, quotes usually come back within one business day.',
      },
      {
        q: 'Do you insure food trucks and caterers, or only storefronts?',
        a: 'Both come up. A food truck adds a commercial auto and a mobile kitchen to the property and liability questions. A caterer adds off-site events and sometimes a commissary. Tell us the operation. We will say if it is an account we can shop.',
      },
    ],
  }),

  page({
    crumb: 'Retail',
    path: '/industries/retail',
    navLabel: 'Retail',
    title: 'Retail Business Insurance in California | Driftstone',
    description:
      'Insurance for California retailers and shops: liability, inventory, business income, and cyber. Independent agency, quotes usually within one business day.',
    eyebrow: 'Retail and shops',
    h1: 'Insurance for California retailers.',
    lede:
      'A shop has a premises, a stockroom, and usually a landlord. If you also sell online, you have shipments and card payments. The policy should describe both, not whichever one was true when you first opened.',
    cta: 'Get a retail quote',
    serviceName: 'Retail business insurance',
    pageLabel: 'Retail',
    relatedTitle: 'Coverage retailers actually use',
    related: [
      { href: '/business-insurance/business-owners-policy', title: "Business owner's policy", text: 'Often the right shape for a storefront, when you qualify.' },
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'Customers on the premises and products you sell.' },
      { href: '/business-insurance/cyber-liability', title: 'Cyber liability', text: 'Card data and an online store are not covered by a property form.' },
      { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'Inventory, fixtures, and the income lost if the shop closes.' },
    ],
    sections: [
      {
        h2: 'Premises, products, and inventory.',
        html: `<p>Retail <a href="/business-insurance/general-liability">general liability</a> has two familiar shapes. Premises and operations is the customer in the aisle. Products and completed operations is the thing you sold after it leaves. A clothing shop and a shop that sells food, supplements, or anything a person uses on their body are not the same products exposure. Importing goods changes it again, because the contract with the supplier and your own label both matter. We ask what you sell. The class code should be able to say it back.</p>
        <p>Inventory is <a href="/business-insurance/commercial-property">property</a>. Seasonal stock, goods at a second location, and merchandise at a trade show are easy to leave off a limit that was set from an average Tuesday. Business income covers the period you cannot open after a covered loss. Extra expense covers the pop-up or the rush freight that keeps orders moving. A limit copied from a prior landlord’s suggestion is not an inventory count.</p>`,
      },
      {
        h2: 'When a business owner’s policy fits a shop.',
        html: `<p>Retail is one of the classes a <a href="/business-insurance/business-owners-policy">business owner’s policy</a> was designed for: liability, contents, tenant improvements, and often business income in one contract. It fits a lot of North County and California storefronts. It fits less well if you do significant installation, if you manufacture, or if the sales are almost entirely a product the carrier does not want. We check. If the package is the right buy, we quote it with more than one A-rated carrier. If it is not, we build the pieces and explain why.</p>
        <p>The lease still governs additional insureds and waiver wording. A BOP does not skip that step. Shopping-center landlords are specific. Send the exhibit with the quote so the certificate you hand over on day one matches the endorsement.</p>`,
      },
      {
        h2: 'Selling online, and the data that comes with it.',
        html: `<p>An online store adds shipping, returns, and a payment process. Property at a warehouse or a 3PL may need to be scheduled. Cargo in transit is not the same as inventory on the shelf. <a href="/business-insurance/cyber-liability">Cyber liability</a> addresses card data, the website, and ransomware in a way a property policy will not. If you take cards in person, the terminal and the network are part of that question too. A small cyber sublimit buried in a package can be enough for a simple shop or obviously not enough. We put the number in front of you.</p>
        <p>Employees, even a few, mean <a href="/business-insurance/workers-compensation">workers’ compensation</a> in California. A store that also delivers in its own car has crossed into <a href="/business-insurance/commercial-auto">commercial auto</a>. None of this is exotic. It is the difference between the shop you described when you opened and the shop you run now.</p>`,
      },
      {
        h2: 'Shopping the renewal, not just the opening.',
        html: `<p>Driftstone is independent. Retail appetite moves with theft, wildfire, and whatever class a carrier is tired of. The owner spent four years at a captive agency and built this one so a shop would not be stuck when that one company tightens. We compare A-rated carriers at the quote and again at every renewal. You usually hear back within one business day. The process is three steps and it does not include a speech about loyalty to a carrier. Loyalty runs to you.</p>
        <p>Qualifying businesses can add the free AI-powered coverage audit if the policies have stacked up — a BOP from one year, a cyber endorsement from another, a lease that changed. The audit lists questions. It does not replace reading the forms with us.</p>
        <p class="callout"><a href="#quote">Request a retail quote</a> or call <a href="tel:+14423595632">442-359-5632</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Is a BOP enough for a small shop?',
        a: 'Often it is the right starting point: liability, contents, and business income in one policy. It is not enough if you have employees and no workers’ compensation, if you deliver in your own vehicle, or if a client contract requires cyber or product limits the package does not show. We quote the BOP and name what still sits outside it.',
      },
      {
        q: 'Does store insurance cover shoplifting?',
        a: 'Theft of inventory can be covered by property insurance, usually subject to deductibles and sometimes to sublimits for theft. Shoplifting losses and employee theft are treated differently on many forms. Employee dishonesty is often a separate crime coverage. Ask for it to be shown if that is a concern, rather than assuming “theft” means every missing item.',
      },
      {
        q: 'I sell on my own site and in a store. Do I need two policies?',
        a: 'Usually one program, described accurately. The location, the inventory wherever it sits, the shipments, and the way you take payment all belong on the application. Two storefronts can mean two locations on one policy. Leaving the website off the application is the mistake, not failing to buy a second brand of insurance.',
      },
      {
        q: 'What limits do shopping-center landlords ask for?',
        a: 'It varies. Many ask for a stated general liability limit, additional insured status, and sometimes a waiver of subrogation or primary wording. The only reliable answer is the insurance section of your lease. Send it and we will match the quote to it or tell you what we cannot match.',
      },
      {
        q: 'Can you insure a new shop with no prior coverage?',
        a: 'Yes, if a carrier will write the class at that address. New retail is common. Construction, protection, and what you sell decide more than how long you have been open. Quotes usually come back within one business day once we have those facts.',
      },
    ],
  }),

  page({
    crumb: 'Professional services',
    path: '/industries/professional-services',
    navLabel: 'Professional services',
    title: 'Professional Services Insurance in California | Driftstone',
    description:
      'Insurance for California consultants, agencies, and professional firms. E&O is the core, with liability, cyber, and office property around it.',
    eyebrow: 'Professional services',
    h1: 'Insurance for professional services firms.',
    lede:
      'Consultants, agencies, designers, bookkeepers, and IT firms sell a service. The policy that matches that sale is professional liability. The office, the lease, and the client data still need their own answers.',
    cta: 'Get a professional quote',
    serviceName: 'Professional services insurance',
    pageLabel: 'Professional services',
    relatedTitle: 'The policies around the work product',
    related: [
      { href: '/business-insurance/professional-liability', title: 'Professional liability / E&O', text: 'Claims-made coverage, retroactive dates, and contract limits.' },
      { href: '/business-insurance/cyber-liability', title: 'Cyber liability', text: 'Client files, email, and funds-transfer fraud.' },
      { href: '/business-insurance/business-owners-policy', title: "Business owner's policy", text: 'The office package, when you want premises and property handled together.' },
      { href: '/industries/real-estate', title: 'Real estate professionals', text: 'A licensed cousin of this page, with its own E&O habits.' },
    ],
    sections: [
      {
        h2: 'Professional liability first.',
        html: `<p>If a client can allege that your work product cost them money, <a href="/business-insurance/professional-liability">professional liability</a> is the policy built for that allegation. General liability will not substitute. Contracts in this world already know that. They ask for an E&O limit, a deductible, and a certificate that shows the retroactive date is intact. Consultants, marketing and design agencies, bookkeepers, architects of a certain scope, IT providers, and similar firms are the core of this page. Licensed professions with their own mandatory forms — some medical, some legal — may need a market we will identify specifically rather than a generic consultant policy. Tell us the license. We will not force the wrong form.</p>
        <p>The definition of professional services has to match the engagement. A firm that advises and also implements, staffs people on site, or resells software is doing more than “consulting.” The definition should say so. Claims-made coverage means the retroactive date and the option for tail if you merge or close are part of the placement. We treat them as part of the quote, not as footnotes.</p>`,
      },
      {
        h2: 'The office is still a premises.',
        html: `<p>Clients visit, or you rent space, or you sign a lease that wants <a href="/business-insurance/general-liability">general liability</a> and an additional insured landlord. That exposure is real and it is ordinary. A <a href="/business-insurance/business-owners-policy">business owner’s policy</a> often fits an office: liability, contents, tenant improvements, business income if the space is unusable. It does not replace E&O. Firms that work from home still have contracts and still have laptops. A homeowners policy is not the office policy and it is not the professional policy. If the home office is minor, we will say what the business forms need to pick up. If clients and employees are there all day, the home and the business need to be untangled on purpose. The <a href="/personal-insurance#home">personal insurance</a> page is the other half of that conversation.</p>`,
      },
      {
        h2: 'Client data is a cyber question.',
        html: `<p>Professional firms hold other people’s information: financials, creative files, employee records, logins. <a href="/business-insurance/cyber-liability">Cyber liability</a> responds to breaches, ransomware, and — when you buy the coverage — fraudulent wires. E&O responds to a mistake in the service. A lost laptop can raise both. Sub-limits inside an E&O form are worth reading and often worth replacing with a real cyber policy when a client contract sets a cyber limit of its own.</p>
        <p>Employees, including the first one, generally mean <a href="/business-insurance/workers-compensation">workers’ compensation</a> in California. A firm that thinks of everyone as a contractor should get advice on classification rather than hope a comp audit agrees. We quote the payroll you confirm is employed.</p>`,
      },
      {
        h2: 'Why firms use an independent agency for this.',
        html: `<p>E&O markets specialize. The carrier that writes a marketing agency may decline an IT firm that has system access, and a captive appointment gives you whichever of those the appointment happens to be. Driftstone shops multiple A-rated markets. The owner spent four years captive and opened an independent agency so the firm’s work would drive the market, not the other way around. We re-shop at renewal and we protect the retroactive date when we move a policy. Quotes usually come back within one business day once the services and the contract limit are clear.</p>
        <p>Three steps. Describe the services and send the insurance paragraph from your master services agreement if you have one. We shop. You choose. Qualifying firms can add the free AI-powered coverage audit to see whether E&O, cyber, and the office package are describing the same business. Professional liability is a specialty we feature. It sits inside a broad agency, next to trades, restaurants, and households, not off in a corner by itself.</p>
        <p class="callout"><a href="#quote">Request a quote</a> or call <a href="tel:+14423595632">442-359-5632</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Which professional firms do you work with?',
        a: 'Consultants, agencies, designers, bookkeepers, IT and technology service firms, and similar companies whose product is a service. Real estate professionals and senior care operators have their own pages because the forms differ. If your license requires a specific E&O market, tell us. We would rather place the right form than stretch a consultant policy.',
      },
      {
        q: 'Is professional liability required in California?',
        a: 'Some licenses require it. Many firms carry it because clients require it in the contract even when the state does not. There is no single statewide rule for every consultant. The contract in front of you is usually the requirement that matters this week.',
      },
      {
        q: 'I work from home. Do I need a business policy?',
        a: 'If you have client contracts, you likely need professional liability regardless of the room you sit in. General liability and property depend on whether clients visit, whether you have equipment worth scheduling, and what the homeowners policy excludes. A homeowners policy is not E&O.',
      },
      {
        q: 'What is the difference between E&O and cyber for a consulting firm?',
        a: 'E&O addresses allegations that the professional service was wrong. Cyber addresses security and privacy events and certain fraud losses. Firms that hold client data usually look at both. A small cyber giveaway inside an E&O policy is not automatically enough for a contract that names a cyber limit.',
      },
      {
        q: 'Can you review the E&O I already have before I switch?',
        a: 'Yes. The items that matter are the professional services definition, the retroactive date, whether defense is inside the limit, and any exclusion that cuts out work you still do. Qualifying businesses can also request the free AI-powered coverage audit as part of that look. Moving the policy is optional. Resetting the retro date by accident is not.',
      },
    ],
  }),
];
