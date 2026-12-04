// Professional liability, cyber, commercial property, and commercial umbrella.

const SITE = 'https://driftstoneinsurance.com';

function page(partial) {
  return Object.assign(
    {
      url: SITE + partial.path,
      form: 'business',
      group: 'line',
      trust: ['Independent agency', 'Multiple A-rated carriers', 'Re-shopped at renewal'],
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
    crumb: 'Professional liability',
    path: '/business-insurance/professional-liability',
    navLabel: 'Professional liability / E&O',
    title: 'Professional Liability (E&O) in California | Driftstone',
    description:
      'California professional liability and E&O for firms whose work is advice or a service. Independent quotes, usually within one business day.',
    eyebrow: 'A Driftstone specialty',
    h1: 'Professional liability and E&O.',
    lede:
      'Professional liability responds when a client says your work, your advice, or your service caused a financial loss. General liability was not built for that sentence. For a lot of California firms, this is the policy the contract actually means.',
    cta: 'Get an E&O quote',
    serviceName: 'Professional liability and errors and omissions insurance',
    pageLabel: 'Professional liability',
    relatedTitle: 'Who asks for E&O',
    related: [
      { href: '/industries/professional-services', title: 'Professional services', text: 'Consultants, agencies, and firms whose product is the work itself.' },
      { href: '/industries/real-estate', title: 'Real estate professionals', text: 'Brokers and property managers, where E&O is often a license or a client requirement.' },
      { href: '/industries/assisted-living', title: 'Assisted living and senior care', text: 'Professional liability for care operations, alongside abuse and molestation.' },
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'Still required. It answers a different question than E&O.' },
    ],
    sections: [
      {
        h2: 'What the policy responds to.',
        html: `<p>Errors and omissions, professional liability, and malpractice are related names for a claims-made problem: someone alleges that a professional service failed, and that the failure cost them money. A consultant’s recommendation, an accountant’s filing, a designer’s specification, a property manager’s handling of a repair, a caregiver’s service within the scope of a license. The allegation does not have to be fair to be a claim. The policy’s job is defense and, when the form and the facts line up, indemnity.</p>
        <p>The definition of professional services on the declarations is the whole game. If the definition is narrower than the work you do, the claim that arrives will describe the work you actually did. We read that definition against your website and your contracts, not against a generic class code. A firm that “consults” but also installs, staffs, or manages property needs the definition to say so, or needs a second policy.</p>
        <p>This is a specialty Driftstone places often, across <a href="/industries/professional-services">professional services</a>, <a href="/industries/real-estate">real estate</a>, and <a href="/industries/assisted-living">senior care</a>. It is not the only thing the agency does. It is one we refuse to treat as an afterthought on a general liability quote.</p>`,
      },
      {
        h2: 'Claims-made forms, retroactive dates, and tail.',
        html: `<p>Most professional liability is claims-made. The policy that responds is the one in force when the claim is made, not the one in force when the work was done — provided the wrongful act happened after the retroactive date. That date is not a formality. A renewal that resets the retro date can leave prior work uninsured. When we move an account, keeping the retroactive date is part of the placement, not a nice-to-have.</p>
        <p>Tail coverage, or an extended reporting period, matters when you close a firm, retire, or switch to a form that will not pick up prior acts. The window to buy it is often short and written into the policy. If you are winding down, tell us before the policy expires. Waiting until a client writes an angry letter is waiting too long.</p>
        <p>Limits are each-claim and aggregate. Defense costs on many E&O forms sit inside the limit, so a long fight spends the same dollars that would have paid a settlement. A contract that requires a million dollars of E&O may not be satisfied, in spirit or in wording, by a limit that defense can consume. We point that out when the form is built that way.</p>`,
      },
      {
        h2: 'How E&O differs from general liability.',
        html: `<p><a href="/business-insurance/general-liability">General liability</a> is for bodily injury and property damage to others, and for a defined set of personal and advertising injury offenses. A client who lost money because the work was wrong, late, or incomplete, without a broken bone or a damaged building, is describing professional liability. Carriers know the difference, and so do the contracts. Many professional services agreements require both, with separate limits, plus a certificate that shows both.</p>
        <p>There is overlap to watch. A design firm that also visits a job site has a premises and operations exposure on general liability and a professional exposure on E&O. An exclusion on one form may push the claim toward the other, or away from both if nobody bought the second policy. <a href="/business-insurance/cyber-liability">Cyber</a> is the third leg when the allegation is a breach of client data rather than a bad deliverable. Some E&O forms include a cyber sublimit. Read it. A sublimit is not a cyber policy.</p>
        <p>Senior care is its own professional form. Allegations can involve care, supervision, and elopement, and they sit beside general liability for a visitor who falls and beside abuse and molestation coverage that general liability often excludes. The <a href="/industries/assisted-living">assisted living page</a> is the longer version. Do not assume a generic consultants’ E&O form is what a licensed care community needs.</p>`,
      },
      {
        h2: 'How an independent agency places it.',
        html: `<p>Professional liability markets are specialized. A carrier that writes consultants may not write real estate managers or residential care. Driftstone shops multiple A-rated markets rather than stretching one appointment to fit. The owner spent four years at a captive agency. One company’s E&O guidelines are a narrow doorway. Independence is how an account that does not fit that doorway still gets a quote.</p>
        <p>We re-shop at renewal and we check the retroactive date when we do. The three steps are unchanged: tell us the services, the contracts, and the limits clients require; we come back with options, usually within one business day; you choose. Qualifying firms that already have E&O and a stack of other policies can add the free AI-powered coverage audit. It is a way to see whether the professional services definition, the general liability exclusions, and the contract you just signed are describing the same business.</p>
        <p class="callout"><a href="#quote">Request a professional liability quote</a> or call <a href="tel:+14423595632">442-359-5632</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'If I have general liability, do I still need E&O?',
        a: 'If clients pay you for advice, a design, a professional service, or a licensed activity, usually yes. General liability responds to injury and property damage. It is not built for a financial loss caused by the work itself. Contracts that list both are telling you the client’s lawyer already made that distinction.',
      },
      {
        q: 'What is a retroactive date?',
        a: 'On a claims-made policy, the retroactive date is the earliest date a wrongful act can occur and still be covered when the claim is made later. Keep it as far back as the prior coverage allows when you change carriers. A renewal that moves the date forward can drop coverage for earlier work.',
      },
      {
        q: 'Do you write E&O for senior care and assisted living?',
        a: 'Yes. It is a specialty, written as professional liability appropriate to the operation, not as an office-consultant form with the community’s name typed in. Abuse and molestation, general liability, property, and workers’ compensation belong in the same conversation. See the assisted living page for how those pieces fit.',
      },
      {
        q: 'Can you match a contract’s E&O limit?',
        a: 'We can quote the limit the contract asks for when a carrier will offer it. Some contracts also dictate deductibles, defense inside or outside the limit, and additional insured status, which professional forms handle differently from general liability. Send the insurance section. We will tell you what the quote can support.',
      },
      {
        q: 'What if I am closing the firm?',
        a: 'Ask about an extended reporting period before the policy ends. Tail coverage lets claims be reported after you stop practicing, for work done while the policy was in force, subject to the retroactive date and the tail you buy. The option is time-limited. Do not wait for the expiration date to mention that you are winding down.',
      },
    ],
  }),

  page({
    crumb: 'Cyber liability',
    path: '/business-insurance/cyber-liability',
    navLabel: 'Cyber liability',
    title: 'Cyber Liability Insurance in California | Driftstone',
    description:
      'Cyber liability for California businesses: breach response, ransomware, and funds-transfer fraud. Independent quotes, usually within one business day.',
    eyebrow: 'Cyber liability',
    h1: 'Cyber liability insurance in California.',
    lede:
      'Cyber insurance is not a product for software companies alone. It is for any business that holds client data, takes payments, or moves money because an email said to. California firms do all three.',
    cta: 'Get a cyber quote',
    serviceName: 'Cyber liability insurance',
    pageLabel: 'Cyber liability',
    relatedTitle: 'Cyber next to the other contracts',
    related: [
      { href: '/industries/professional-services', title: 'Professional services', text: 'Client files live on the same systems as the work product.' },
      { href: '/industries/retail', title: 'Retail', text: 'Card payments and an online store are a cyber exposure, not just a property one.' },
      { href: '/business-insurance/professional-liability', title: 'Professional liability', text: 'A bad deliverable and a data breach are different allegations.' },
      { href: '/industries/real-estate', title: 'Real estate', text: 'Wire fraud on a closing or a rent payment is a funds-transfer problem.' },
    ],
    sections: [
      {
        h2: 'Two sides: your loss, and someone else’s claim.',
        html: `<p>Cyber policies are usually two contracts stapled together. First-party coverage is for your own loss: forensic help after a breach, notification and credit monitoring where the law or the carrier’s panel requires it, ransomware and extortion, the income you lose while systems are down, and the extra cost of operating by hand. Third-party coverage is for claims other people make against you because their data was involved, including defense and liability. A policy that is only one of those is a partial answer. Ask which side a quote actually includes.</p>
        <p>Business interruption inside a cyber form is not the same as business income on a <a href="/business-insurance/commercial-property">property policy</a>. The property form is about a physical loss to property. The cyber form is about a system outage, often with a waiting period measured in hours and a sublimit that is easy to miss. If the point-of-sale system or the scheduling software is how you operate, that sublimit deserves a real conversation.</p>`,
      },
      {
        h2: 'Funds-transfer fraud and social engineering.',
        html: `<p>The loss many small firms actually have is not a movie-style breach. It is an email that looks like a vendor, a client, or a company officer, with new wiring instructions. Money moves. The next morning the real vendor asks where the payment is. Social engineering and funds-transfer fraud coverage is how a cyber policy addresses that, and it is often a sublimit, sometimes an optional endorsement. <a href="/industries/real-estate">Real estate</a> transactions and any business that pays suppliers from an inbox should ask about it by name.</p>
        <p>A callback procedure — confirming wire changes on a known phone number, not the one in the email — is both an underwriting question and the control that prevents the loss. We are not your IT department. We will tell you that carriers ask, because they do. Multi-factor authentication on email and on remote access is the other question that shows up on almost every application. Accounts that cannot answer it are harder to place. That is an appetite fact, not a sales line.</p>`,
      },
      {
        h2: 'What this does not replace.',
        html: `<p><a href="/business-insurance/professional-liability">Professional liability</a> responds to errors in your services. If a consultant’s advice was wrong, E&O is the form. If the consultant’s laptop full of client files was stolen and the clients sue over the exposure, cyber is the form. Some events argue both. Buying one and hoping is how the argument happens without a policy on the table.</p>
        <p><a href="/business-insurance/general-liability">General liability</a> is not a cyber policy. Data and privacy exclusions on liability forms are common. A <a href="/business-insurance/business-owners-policy">business owner’s policy</a> may offer a cyber endorsement with a small sublimit. Read the sublimit against a contract that requires a million dollars of cyber liability. The endorsement might satisfy a landlord who copied a checklist. It might not satisfy a client who wrote the number down on purpose.</p>
        <p>Retailers who take cards, firms on the <a href="/industries/professional-services">professional services</a> page, and anyone storing employee or resident information — including <a href="/industries/assisted-living">senior care</a> communities — have data even if they never think of themselves as a technology company. The application asks what you collect, who hosts it, and whether backups are separate from the live system. Those answers decide both price and whether a quote exists.</p>`,
      },
      {
        h2: 'How Driftstone shops cyber.',
        html: `<p>Cyber markets move quickly, and they are not interchangeable. Driftstone is independent, so a cyber quote goes to multiple A-rated carriers that will consider the class. A carrier that writes an office consultant may decline a retailer with a thin point-of-sale setup, and the reverse. The owner’s years at a captive agency are a reminder that one market’s guidelines are not the industry. We come back with what is available, usually within one business day once the application questions are answered, and we re-shop at renewal because last year’s cyber form is a poor thing to renew on autopilot.</p>
        <p>The process stays three steps and low pressure. You describe the systems and the contracts. We shop. You choose. Qualifying businesses can add the free AI-powered coverage audit when cyber is part of a larger program and you want a list of questions about how the policies overlap. The audit does not configure your email, and it does not promise a breach will be covered.</p>
        <p class="callout"><a href="#quote">Request a cyber quote</a> or call <a href="tel:+14423595632">442-359-5632</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Is cyber insurance only for tech companies?',
        a: 'No. Any business that holds other people’s information, takes electronic payments, or wires money based on email has the exposure. Consultants, retailers, property managers, and care communities buy it for those reasons. The class of business changes the application. It does not change whether the question is worth asking.',
      },
      {
        q: 'Does my general liability or BOP include cyber?',
        a: 'General liability commonly excludes data and privacy events. A business owner’s policy sometimes offers a cyber endorsement with a sublimit. Compare that sublimit to what a client contract requires and to what a week of downtime would cost. A sublimit can be a start. It is not automatically a full cyber policy.',
      },
      {
        q: 'Will a cyber policy pay a fraudulent wire?',
        a: 'Only if funds-transfer fraud or social engineering coverage is on the form, and only up to that sublimit, subject to the conditions. It is often optional. Ask for it to be shown on the quote if wire payments are part of how you operate. A verified callback procedure is the control carriers expect alongside the coverage.',
      },
      {
        q: 'Why do applications ask about multi-factor authentication?',
        a: 'Because compromised email and remote access are how many of these losses start. Carriers use the answer in underwriting. Turning it on is an operational step, not something an insurance policy does for you. If it is not in place, say so. A declined quote is better than an application that does not match the network.',
      },
      {
        q: 'How is this different from professional liability?',
        a: 'Professional liability addresses errors in the service you were hired to perform. Cyber addresses security and privacy events, system outages, and certain fraud losses. A single incident can raise both issues. Firms that hold client data usually need to look at both policies, not choose one.',
      },
    ],
  }),

  page({
    crumb: 'Commercial property',
    path: '/business-insurance/commercial-property',
    navLabel: 'Commercial property',
    title: 'Commercial Property Insurance in California | Driftstone',
    description:
      'Commercial property insurance for California buildings, equipment, and inventory, including business income. Independent agency, multiple A-rated carriers.',
    eyebrow: 'Commercial property',
    h1: 'Commercial property insurance in California.',
    lede:
      'Property insurance is the policy that rebuilds or replaces what you own — or what you are responsible for under a lease — after a covered cause of loss. In California, the address and the construction matter as much as the limit.',
    cta: 'Get a property quote',
    serviceName: 'Commercial property insurance',
    pageLabel: 'Commercial property',
    relatedTitle: 'Property in context',
    related: [
      { href: '/business-insurance/business-owners-policy', title: "Business owner's policy", text: 'A package that includes property when the class of business qualifies.' },
      { href: '/industries/real-estate', title: 'Landlords and property managers', text: 'Buildings you rent to others, which are not homeowners policies.' },
      { href: '/industries/restaurants', title: 'Restaurants', text: 'Equipment, spoilage, and business income after a kitchen loss.' },
      { href: '/business-insurance/carlsbad', title: 'Carlsbad and North County', text: 'Why a coastal suite and an inland building are different applications.' },
    ],
    sections: [
      {
        h2: 'Building, business personal property, and tenant improvements.',
        html: `<p>Commercial property splits the physical things into categories, and the category decides who should insure them. The building is the structure. Business personal property is your contents: equipment, furniture, stock. Tenant improvements and betterments are the changes a tenant paid for inside a landlord’s building. A lease often assigns those responsibilities. Insuring the building when the landlord already does, or failing to insure improvements the lease makes your problem, is a common and expensive mismatch. Send the lease section if you have it.</p>
        <p>Valuation is the next line. Replacement cost pays to replace with new property of like kind, subject to the limit and the form. Actual cash value subtracts depreciation. A limit set from an old purchase price, or from a property-tax assessment, is not a replacement-cost estimate. Coinsurance provisions reduce a payout when the limit is too low relative to the value at the time of loss. We would rather have a slightly uncomfortable conversation about the limit now.</p>`,
      },
      {
        h2: 'Business income and extra expense.',
        html: `<p>A property form that replaces the stove and not the two months of receipts is half a plan. Business income coverage replaces income you lose when a covered property loss shuts you down. Extra expense pays the additional cost to keep operating — a temporary location, rush equipment, overtime. Many <a href="/business-insurance/business-owners-policy">business owner’s policies</a> include some version of this. Standalone property quotes should be asked to include it too. The limit and the waiting period are the terms that matter. A 72-hour wait is a different contract from a wait measured in days you cannot afford.</p>
        <p>Civil authority and utility service are extensions people discover they wanted after a loss. They are not automatically on every form, and they have sublimits. If a city closes your block, or a power outage spoils a walk-in, the base form may not respond. <a href="/industries/restaurants">Restaurants</a> should ask about spoilage specifically. <a href="/industries/retail">Retailers</a> should ask about seasonal inventory that is not in the building all year.</p>`,
      },
      {
        h2: 'California causes of loss, without the folklore.',
        html: `<p>Fire, theft, water, and equipment breakdown are everyday property questions everywhere. California adds wildfire as an underwriting fact for many addresses, coastal and inland, and it adds a market that has become selective about habitational schedules and about older buildings. A location in Carlsbad is not the same submission as a location in a brush area of Escondido. We do not flatten <a href="/business-insurance/carlsbad">North County</a> into one rate. Carriers will not either.</p>
        <p>Earthquake is typically excluded from a standard property form and bought separately if you want it. Flood often is too. We will say when a peril is not in the quote so you are not reading the brochure version of “all risk.” Equipment breakdown — boilers, HVAC, electrical — is its own coverage because a mechanical failure is not always a covered cause of loss on the property form. For a commercial kitchen or a care community with commercial laundry and kitchens, it belongs on the list.</p>
        <p>Ordinance or law coverage addresses the cost of bringing a damaged building up to current code during repairs. Older California buildings run into this. The coverage has parts: the undamaged portion you are required to demolish, the cost of demolition, and the increased cost of construction. None of them are free add-ons on every policy. If you own the building, ask. If you are the tenant, the lease may push some of that back to the landlord, and some of it may still be yours.</p>`,
      },
      {
        h2: 'How we place property.',
        html: `<p>Property is where captive appointments feel smallest. One carrier’s wildfire or habitational guidelines can end a quote before it starts. Driftstone shops multiple A-rated carriers. The owner spent four years at a captive agency and did not open an independent practice in order to have only one property market. If the standard market will not write a location, we will tell you, including when a residual option is the honest path. We do not invent capacity.</p>
        <p>Quotes usually come back within one business day for a straightforward contents schedule. A building needs construction, updates, and often a photo or an address the carrier can score. We re-shop at renewal because property pricing in this state moves. You keep the agency if the policy has to move with it.</p>
        <p>Qualifying businesses can add the free AI-powered coverage audit when property is one of several policies and you want a check on limits, coinsurance, and whether business income was ever set on purpose. <a href="#quote">Request a property quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. Landlords should also read the <a href="/industries/real-estate">real estate page</a>. Households insuring a home they live in should use <a href="/personal-insurance#home">personal home insurance</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Does commercial property cover a building I rent but do not own?',
        a: 'You insure what you are responsible for. Tenants usually insure their contents and tenant improvements, and sometimes the income they would lose. The landlord insures the building, unless the lease says otherwise. The lease is the document that answers this, and it is worth sending with the quote request.',
      },
      {
        q: 'Is earthquake included?',
        a: 'A standard commercial property policy typically excludes earthquake. It can sometimes be bought separately. If earthquake is a concern for your building, ask for it to be quoted on its own rather than assuming the property policy picked it up. The same is true of flood on many forms.',
      },
      {
        q: 'What is coinsurance?',
        a: 'It is a penalty for insuring property for less than a stated percentage of its value. If you insure too little, a partial loss can pay less than the damage, even when the damage is under your limit. Setting the limit from a real replacement estimate is how you avoid the penalty. We will flag a limit that looks thin.',
      },
      {
        q: 'Do I need business income if I could work from home after a loss?',
        a: 'If a shutdown would not cost you income or extra expense, maybe not. Most businesses with a location, inventory, or equipment cannot simply move the operation overnight. Business income and extra expense are how the policy addresses that period. A consultant with no location has a different answer from a restaurant.',
      },
      {
        q: 'Can a BOP replace a standalone property policy?',
        a: 'When you qualify for a business owner’s policy, property is part of the package and may be the simpler buy. Many buildings — habitational, heavy cooking, contractor’s yards — do not qualify. We quote the form the class can actually get.',
      },
    ],
  }),

  page({
    crumb: 'Commercial umbrella',
    path: '/business-insurance/commercial-umbrella',
    navLabel: 'Commercial umbrella',
    title: 'Commercial Umbrella Insurance in California | Driftstone',
    description:
      'Commercial umbrella insurance above California general liability and auto. Higher contract limits, shopped independently with A-rated carriers.',
    eyebrow: 'Commercial umbrella',
    h1: 'Commercial umbrella insurance.',
    lede:
      'An umbrella adds liability limits above the policies you already carry. It is how a contract that wants more than your general liability limit gets a serious answer, and it only works if the policies underneath still qualify.',
    cta: 'Get an umbrella quote',
    serviceName: 'Commercial umbrella insurance',
    pageLabel: 'Commercial umbrella',
    relatedTitle: 'The policies an umbrella sits on',
    related: [
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'The underlying policy most contracts name first.' },
      { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'Auto liability has to meet the umbrella’s underlying minimum.' },
      { href: '/personal-insurance#umbrella', title: 'Personal umbrella', text: 'A different policy, for households rather than for the business.' },
      { href: '/industries/contractors', title: 'Contractors', text: 'Job contracts are where higher umbrella limits show up in writing.' },
    ],
    sections: [
      {
        h2: 'What an umbrella adds, and what it does not.',
        html: `<p>A commercial umbrella provides additional liability limits when a covered claim exhausts the underlying policy, typically <a href="/business-insurance/general-liability">general liability</a>, <a href="/business-insurance/commercial-auto">commercial auto</a>, and employer’s liability on the workers’ compensation policy. A contract that asks for five million in liability when you carry one million is asking for this structure, or for a higher primary limit. The umbrella is often the cleaner way to get there.</p>
        <p>It is not a property policy. It does not replace a building, pay business income, or fill a workers’ compensation statutory benefit. It is not a professional liability policy unless the form specifically follows an underlying E&O policy, which many umbrellas do not. If the contract’s higher limit is for <a href="/business-insurance/professional-liability">errors and omissions</a>, you need an E&O limit, not a general umbrella and a hopeful certificate. It is also not a <a href="/personal-insurance#umbrella">personal umbrella</a>. A personal umbrella sits over a home and a personal auto. It does not become a commercial umbrella because you own a company.</p>`,
      },
      {
        h2: 'Underlying limits have to stay in place.',
        html: `<p>Umbrella carriers require the policies underneath to carry minimum limits. If you reduce the auto liability limit at renewal to save premium, you can break the umbrella’s terms. The gap between what you now carry and what the umbrella required can become a gap you pay yourself. When Driftstone re-shops a program, we look at the stack. Moving general liability to a new carrier is fine. Moving it to a limit the umbrella will not follow is not.</p>
        <p>Scheduling matters. An umbrella follows the underlying policies listed or the exposures it describes. A new location, a new entity, or a truck added only to the auto policy may need to be shown to the umbrella carrier too. Certificates that list the umbrella limit for a job should match a policy that actually includes that operation. We would rather amend the schedule than explain a certificate that overreached.</p>`,
      },
      {
        h2: 'Where California contracts ask for one.',
        html: `<p><a href="/industries/contractors">Contractors</a> see umbrella requirements on subcontracts constantly, often stacked with additional insured wording on the underlying general liability. The umbrella may follow those additional insureds when the underlying does, and it may not. The endorsement has to be checked, not assumed. <a href="/industries/real-estate">Property owners</a> and managers buy umbrellas because premises claims do not politely stop at a million dollars. <a href="/industries/transportation">Transportation</a> accounts buy them because auto severity is the obvious reason higher limits exist.</p>
        <p>A lease that wants two million may be satisfied by a primary general liability limit of two million, or by one million primary and an umbrella. Landlords differ. Some accept the umbrella. Some want the primary limit itself raised. Send the insurance exhibit. We will quote the structure they actually accept, from carriers that will write it, instead of issuing a certificate and hoping the venue does not read it.</p>`,
      },
      {
        h2: 'How we shop the layer.',
        html: `<p>Umbrella pricing follows the underlying risk. A clean office and a roofing contractor are not the same submission, and a carrier that writes one may not write the other. Driftstone is independent and takes the layer to multiple A-rated markets. The owner’s four years at a captive agency are relevant here in a specific way: a captive umbrella, when it exists, follows only that company’s underlying policies. If your liability and your auto are in different markets — which is normal — you need an umbrella that will accept that schedule. Independence is how that quote happens.</p>
        <p>You usually hear back within one business day once the underlying policies are known. If you are buying the whole program at once, we quote the umbrella with the primary so the limits match. We re-shop the layer at renewal along with everything else. The three steps do not get more complicated because the limit is larger. Tell us the contract number. We shop it. You choose, without a push toward a single carrier.</p>
        <p class="callout"><a href="#quote">Request an umbrella quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. The underlying lines are mapped on the <a href="/business-insurance">business insurance</a> page.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Is an umbrella the same as raising my general liability limit?',
        a: 'Both can satisfy a contract, and the contract may prefer one. Raising the primary limit changes the general liability policy itself. An umbrella adds a layer above general liability, auto, and often employer’s liability. The umbrella can be broader or narrower than the primary form. We quote the version the contract and the carriers will accept.',
      },
      {
        q: 'Does a commercial umbrella cover professional liability?',
        a: 'Usually not, unless it is specifically written to follow an underlying professional policy. Most commercial umbrellas follow general liability and auto. If a client wants a higher E&O limit, buy it on the professional policy. Do not list an umbrella on a certificate as if it were E&O.',
      },
      {
        q: 'What happens if my auto limits drop below what the umbrella requires?',
        a: 'You can create a gap. The umbrella may not drop down to replace limits you removed from the underlying policy. Before you change auto or general liability at renewal, check the umbrella’s schedule of underlying limits. We do that check when we handle the renewal.',
      },
      {
        q: 'Can a personal umbrella cover my business?',
        a: 'No. A personal umbrella is for personal liability, typically over a home and personal auto. Business operations, commercial autos, and professional services need a commercial form. Mixing them on one certificate is a good way to disappoint a certificate holder.',
      },
      {
        q: 'How large a limit should I buy?',
        a: 'Start with the contract in front of you, then with the severity of the operation. A contract figure is a minimum, not a risk analysis. We will quote the limit the contract names and talk through whether the operation justifies more. We will not invent a number and call it a rule of thumb.',
      },
    ],
  }),
];
