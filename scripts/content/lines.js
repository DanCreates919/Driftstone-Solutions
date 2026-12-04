// Eight commercial coverage lines. Each article is unique; shared chrome is in the template.

const SITE = 'https://driftstoneinsurance.com';

function page(partial) {
  const crumbs = partial.crumbs || [
    { name: 'Home', href: '/' },
    { name: 'Business insurance', href: '/business-insurance' },
    { name: partial.crumb },
  ];
  return Object.assign(
    {
      url: SITE + partial.path,
      form: 'business',
      group: 'line',
      trust: ['Independent agency', 'Multiple A-rated carriers', 'Re-shopped at renewal'],
      crumbs,
    },
    partial
  );
}

module.exports = [
  page({
    crumb: 'General liability',
    path: '/business-insurance/general-liability',
    navLabel: 'General liability',
    title: 'General Liability Insurance in California | Driftstone',
    description:
      'California general liability insurance from an independent agency. Contracts, certificates, and A-rated carriers. Call 442-359-5632 for a quote.',
    eyebrow: 'General liability',
    h1: 'General liability insurance in California.',
    lede:
      'General liability is the policy landlords, general contractors, and clients ask for by name. It is also the policy people expect to do jobs it was never written to do. Here is the distinction, and how Driftstone shops it.',
    cta: 'Get a liability quote',
    serviceName: 'General liability insurance',
    pageLabel: 'General liability',
    relatedTitle: 'Liability rarely travels alone',
    related: [
      { href: '/business-insurance', title: 'Business insurance hub', text: 'How general liability fits with the rest of a California program.' },
      { href: '/business-insurance/professional-liability', title: 'Professional liability', text: 'The policy that responds to advice and services, which GL usually does not.' },
      { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'Higher limits when a contract asks for more than the GL policy carries.' },
      { href: '/industries/contractors', title: 'Contractors and trades', text: 'Ongoing and completed operations, additional insureds, and job-site certificates.' },
    ],
    sections: [
      {
        h2: 'What general liability is for.',
        html: `<p>A general liability policy is written for claims that you injured someone else or damaged their property in the course of the business. A customer trips in the shop. A contractor’s ladder marks a client’s floor. An advertisement is alleged to have disparaged a competitor. Those are the classic shapes: bodily injury, property damage, and personal and advertising injury. Premises, operations, and products are the usual boxes on the form. For a contractor, completed operations — the work after you have left the job — matters as much as the work while you are there.</p>
        <p>Limits are usually shown as an each-occurrence figure and an aggregate. A contract that says “one million per occurrence and two million aggregate” is asking for those two numbers. It is not asking you to guess. If the contract asks for more than the policy provides, the answer is a higher limit or a <a href="/business-insurance/commercial-umbrella">commercial umbrella</a>, not a certificate that pretends the limit is larger than it is.</p>
        <p>Defense is part of the value. When a covered claim is made, the policy’s defense provisions are often as important as the indemnity limit. Read whether defense costs sit inside the limit or outside it. On some forms they reduce what is left to pay a judgment.</p>`,
      },
      {
        h2: 'What a general liability policy does not cover.',
        html: `<p>Employees injured at work belong on <a href="/business-insurance/workers-compensation">workers’ compensation</a>, not general liability. Your own building, tools, and inventory belong on <a href="/business-insurance/commercial-property">property</a> or an inland marine form. Vehicles belong on <a href="/business-insurance/commercial-auto">commercial auto</a>. A client who says your design, your advice, or your professional service cost them money is describing <a href="/business-insurance/professional-liability">professional liability</a>. Data breaches and ransomware are <a href="/business-insurance/cyber-liability">cyber</a> conversations. Abuse and molestation is frequently excluded or capped on a general liability form, which is why <a href="/industries/assisted-living">senior care</a> accounts have to ask about it directly.</p>
        <p>Expected or intended injury, contractual liability you assumed beyond what the form gives back through an insured-contract exception, pollution, and professional services are common exclusions. The names vary by carrier. The habit that prevents surprises is the same: match the exclusion to the operation. A restaurateur’s liquor exposure, a contractor’s subs, and a consultant’s deliverable are three different tests.</p>
        <p>A certificate does not add coverage. It reports coverage. If a landlord wants to be an additional insured, the endorsement has to exist. If they want primary and noncontributory wording, or a waiver of subrogation, the form has to say so. We issue certificates for clients and we will tell you when the policy cannot support what the contract demands.</p>`,
      },
      {
        h2: 'How California contracts use this policy.',
        html: `<p>Leases for retail and office space in California commonly require general liability, name the landlord as an additional insured, and set a minimum limit. Subcontracts on construction projects stack liability, workers’ compensation, and auto, and they often require that your policy respond on a primary basis for the additional insured’s vicarious risk. Event venues and cities add their own additional-insured schedules. None of this is exotic. It is paperwork that has to match the form before you start the job.</p>
        <p>Classification is the other half. Carriers rate general liability by class code, revenue, payroll, or both. A description that says “handyman” when you are pulling permits as a licensed contractor, or “consulting” when you are installing equipment, is how the wrong price and the wrong exclusion end up on the policy. We would rather argue about the class at the quote than at the claim.</p>
        <p>A <a href="/business-insurance/business-owners-policy">business owner’s policy</a> includes general liability for many shops and offices. Contractors, habitational property, and some restaurants do not fit that package and need the liability written on its own. Eligibility is a carrier decision. We shop it instead of forcing a package that will be declined.</p>`,
      },
      {
        h2: 'How Driftstone shops general liability.',
        html: `<p>Driftstone is independent. The owner spent four years with a single carrier before opening this agency, which is long enough to learn that one company’s appetite is not a market. General liability for your class may be easy at one carrier and restricted at another because of losses, subcontracted work, or the state. We take the account to multiple A-rated carriers and explain the options side by side, usually within one business day.</p>
        <p>At renewal we re-shop. A flat renewal is not a favor if the rate drifted or a contract now needs wording you do not have. You keep the agency if the policy has to move. The three steps are the whole process: tell us the operation and send the contract if you have one, we shop it, you choose. No pressure to bind with a house company, because we do not have one.</p>
        <p>Qualifying businesses that already carry liability can add the free AI-powered coverage audit. It compares what you described buying with what you described doing, and it flags questions — limits, additional insureds, overlaps with professional or auto forms. It does not decide a claim.</p>
        <p class="callout"><a href="#quote">Request a general liability quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. The rest of the program is on the <a href="/business-insurance">California business insurance</a> page.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Does general liability cover my work if a client is unhappy with it?',
        a: 'Unhappy is not a coverage trigger. General liability responds to injury and property damage, and to a narrow set of personal and advertising injury offenses. A claim that your professional service or advice caused a financial loss, with no injury and no damaged property, is what professional liability is for. Many contracts require both policies for that reason.',
      },
      {
        q: 'Can you add my landlord or general contractor as an additional insured?',
        a: 'When the policy allows it, yes. Additional insured status comes from an endorsement, often triggered by a written contract. We need the contract, or at least the insurance section, so the endorsement matches what they asked for. A certificate alone does not make someone an additional insured.',
      },
      {
        q: 'Is a one-million-dollar limit enough?',
        a: 'It is a common starting point, and many leases and subcontracts still ask for one million per occurrence and two million aggregate. Others ask for more, especially on larger projects or in professional services. The contract and the severity of the risk set the number. An umbrella is how accounts satisfy a higher limit without rewriting the underlying policy’s face amount.',
      },
      {
        q: 'Do I need general liability if I work from home and have no customers on site?',
        a: 'Often yes, if you have a lease, a client contract, or operations that can damage someone else’s property. Premises exposure is smaller at a home office. Products, completed operations, and personal and advertising injury may not be. A homeowners policy is a poor substitute. Tell us what you actually do and we will say whether liability belongs on a business form.',
      },
      {
        q: 'How fast can I get a certificate?',
        a: 'If the policy is already in force with us, certificates are part of the service and are usually straightforward. If you are buying the policy in order to start a job, the certificate follows binding. Quotes themselves usually come back within one business day, subject to the information the carrier needs.',
      },
    ],
  }),

  page({
    crumb: "Workers' compensation",
    path: '/business-insurance/workers-compensation',
    navLabel: "Workers' compensation",
    title: "Workers' Comp Insurance in California | Driftstone",
    description:
      "California workers' compensation for employers, shopped by an independent agency. Payroll, class codes, and certificates. Quotes usually within one business day.",
    eyebrow: "Workers' compensation",
    h1: "Workers' compensation for California employers.",
    lede:
      'If you have employees in California, workers’ compensation is not optional in the way other lines are. It is also more than a policy you buy and forget. Payroll, class codes, and the audit are the policy.',
    cta: "Get a workers' comp quote",
    serviceName: "Workers' compensation insurance",
    pageLabel: "Workers' compensation",
    relatedTitle: 'Accounts that ask about comp first',
    related: [
      { href: '/industries/contractors', title: 'Contractors and trades', text: 'Job-site certificates and class codes for field employees.' },
      { href: '/industries/restaurants', title: 'Restaurants', text: 'Higher-turnover payroll and the kitchen classifications carriers use.' },
      { href: '/industries/assisted-living', title: 'Assisted living and senior care', text: 'Caregiving staff and the comp policy that sits beside professional liability.' },
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'The other policy people confuse with workers’ compensation.' },
    ],
    sections: [
      {
        h2: 'Who needs it in California.',
        html: `<p>California generally requires workers’ compensation for employers as soon as they have an employee — one employee is enough. That includes many small companies that still think of comp as something “bigger firms” carry. Officers, partners, and members of certain entities can sometimes be included or excluded, and the rules depend on the type of entity and the paperwork. That is a conversation with current information, not a conclusion to draw from a webpage. If you are unsure whether a person is an employee for comp purposes, do not treat a 1099 label as the answer. Misclassification is a legal question. We quote the payroll you identify as employed, and we will say so if the operation suggests the question needs a qualified advisor.</p>
        <p>Out-of-state work and employees hired in other states change the application. Driftstone places California accounts. If your people only work here, say that. If they travel, say that too, because a California policy is not a universal pass for every job site in the country.</p>`,
      },
      {
        h2: 'What the policy is built to do.',
        html: `<p>Workers’ compensation pays for medical care and a portion of lost wages when an employee is injured or becomes ill because of work, under the state’s benefit structure. It is a no-fault system in the sense that the employee does not have to prove the employer was negligent to receive statutory benefits. Employer’s liability — the other part of a standard comp policy — responds to certain employment-related claims that fall outside the statutory benefit, within the limits on the policy. It is not a substitute for <a href="/business-insurance/general-liability">general liability</a>, and general liability is not a substitute for it. An injured employee is a comp claim. An injured customer is a liability claim.</p>
        <p>The policy does not replace a safety program, and it does not decide who is at fault on a job site in the way a lawsuit would. It is the funding mechanism the state requires so an injury is not a fight about whether the business can write a check for surgery.</p>`,
      },
      {
        h2: 'Class codes, payroll, and the audit.',
        html: `<p>Premium is driven by classification and by payroll. A clerical employee and a roofer are not the same rate. Putting field payroll in a clerical code to make the quote smaller is not a strategy. It is an audit problem, and audits in California are routine. At the end of the term the carrier compares estimated payroll to actual payroll, by class. If you grew, you owe the difference. If you shrank, you may receive a return. We would rather set the estimate honestly and adjust than explain a surprise bill.</p>
        <p>Subcontractors are the other audit item, especially for <a href="/industries/contractors">contractors</a>. If a sub does not carry their own workers’ compensation, their cost can be picked up on your audit. Collect certificates. A handshake is not proof of coverage. <a href="/industries/restaurants">Restaurants</a>, <a href="/industries/assisted-living">care communities</a>, and <a href="/industries/transportation">trucking</a> operations have their own class codes and their own patterns of overtime and turnover. The application should describe the work the way the loss would describe it.</p>
        <p>Experience modification — the mod — is the factor that moves a larger employer’s price based on prior losses compared with similar businesses. Smaller accounts may be too small for a mod to apply. We do not quote a mod you do not have, and we do not promise that shopping will erase one. Losses follow the employer. What shopping can do is find a carrier willing to write the class at a competitive rate given the mod you actually carry.</p>`,
      },
      {
        h2: 'Certificates, and how an independent agency shops comp.',
        html: `<p>General contractors and many commercial clients will not let you on site without a workers’ compensation certificate. We issue them for policies we place. If a waiver of subrogation is part of the contract, it has to be on the policy. Tell us before you promise it.</p>
        <p>Comp markets in California are not identical. Some carriers want certain trades and decline others. State funds and private carriers compete for different appetites, and an account that is routine for one is a referral for another. Driftstone is independent, so a workers’ compensation quote goes to multiple markets rather than to a single captive company. The owner’s four years at a captive agency are the reason that distinction is not theoretical. Options usually come back within one business day when the payroll and class codes are clear. A messy ownership structure or missing loss runs takes longer, and we will tell you what is missing.</p>
        <p>We re-shop at renewal. Payroll changes, and so does carrier appetite. You should not stay with a company out of inertia if another admitted market will write the same classes on cleaner terms. You also should not move for a small difference that disappears at the audit. We will say which is which.</p>
        <p class="callout">Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a workers’ compensation quote</a>. If you are building a full program, start at <a href="/business-insurance">California business insurance</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'I only have one employee. Do I still need workers’ compensation?',
        a: 'In California, employers generally must carry workers’ compensation once they have any employees, and one employee counts. There are narrow situations involving owners and officers that depend on entity type. Do not assume you are exempt because the company is small. If you are unsure, ask before you hire, not after an injury.',
      },
      {
        q: 'Does workers’ compensation cover independent contractors?',
        a: 'It covers employees. Whether a worker is an employee for this purpose is a legal question, and a 1099 does not settle it. If you use subcontractors, keep proof that they carry their own comp. Uninsured subcontract labor is a common audit charge on contractor policies.',
      },
      {
        q: 'What happens at the premium audit?',
        a: 'The carrier compares the payroll you estimated with the payroll you actually paid, by classification. You pay additional premium if payroll was higher, and you may receive a return if it was lower. Keeping payroll records by class, and certificates from subs, makes the audit dull. Dull is the goal.',
      },
      {
        q: 'Can you put a waiver of subrogation on the policy?',
        a: 'Often, yes, when a written contract requires it. It is an endorsement, sometimes with its own premium. Ask before you sign a subcontract that promises a waiver you have not bought. We can usually add it when the carrier offers it for that class.',
      },
      {
        q: 'Will a general liability policy pay an injured employee?',
        a: 'No. Workplace injury to an employee is the workers’ compensation system. General liability is for third parties. Carrying one does not satisfy the requirement for the other, and a certificate of liability is not a certificate of workers’ compensation.',
      },
    ],
  }),

  page({
    crumb: 'Commercial auto',
    path: '/business-insurance/commercial-auto',
    navLabel: 'Commercial auto',
    title: 'Commercial Auto Insurance in California | Driftstone',
    description:
      'Commercial auto for California work trucks, fleets, and hired drivers. Independent quotes from A-rated carriers, usually within one business day.',
    eyebrow: 'Commercial auto',
    h1: 'Commercial auto insurance in California.',
    lede:
      'A personal auto policy is built for a household. A vehicle that delivers, visits job sites, or carries employees is often a commercial auto exposure, even when the title is in a person’s name.',
    cta: 'Get a commercial auto quote',
    serviceName: 'Commercial auto insurance',
    pageLabel: 'Commercial auto',
    relatedTitle: 'Vehicles sit next to other lines',
    related: [
      { href: '/industries/transportation', title: 'Transportation', text: 'Delivery, hauling, and the difference between auto liability and cargo.' },
      { href: '/industries/contractors', title: 'Contractors and trades', text: 'Trucks, tools in the truck, and the employees who drive them.' },
      { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'Extra liability over auto when a contract asks for higher limits.' },
      { href: '/personal-insurance#auto', title: 'Personal auto', text: 'The household policy, and why business use may not belong on it.' },
    ],
    sections: [
      {
        h2: 'When the personal policy is the wrong contract.',
        html: `<p>California requires drivers to carry evidence of financial responsibility. Meeting that requirement on a personal auto policy does not mean the policy will respond when the vehicle is used to make money. Many personal forms limit or exclude business use, delivery, and the hauling of tools or goods for pay. The exclusion is not a technicality. It is the boundary of the contract. A contractor who “just uses the truck for work,” a caterer who delivers, and a retailer who runs orders in the family car are all people who should read that boundary before they rely on it.</p>
        <p>Titling does not settle the question either. A truck in a personal name, used every day by the business, is still a business use. We place it where the use matches the form. If the vehicle is truly personal and the business use is incidental, say so and we will look at whether a personal policy with the right use rating is enough. Guessing is how claims get denied.</p>`,
      },
      {
        h2: 'Owned, hired, and non-owned autos.',
        html: `<p>Owned autos are the ones on your schedule or, on some symbol structures, any auto you own. Hired autos are vehicles you rent, borrow, or lease. Non-owned autos are vehicles the business does not own but that employees drive for work — their own cars on a delivery or a sales call. A company with no fleet can still have a hired and non-owned exposure. That endorsement is often inexpensive relative to the lawsuit it is meant to address, and it does not replace the employee’s own insurance. It sits above a gap.</p>
        <p>Physical damage — comprehensive and collision — is optional in the sense that liability is the legal concern and damage to your own truck is a balance-sheet concern. Lenders do not treat it as optional. Tools locked in the truck are often not auto physical damage. They are inland marine or property. A totaled truck and a stolen compressor are two claims on two forms. <a href="/industries/contractors">Contractors</a> run into this split constantly.</p>`,
      },
      {
        h2: 'Drivers, radius, and what the application asks.',
        html: `<p>Commercial auto underwriting is concrete. Who drives. Their records. Where the vehicle is garaged. How far it travels. What it carries. A local contractor who stays in North County is a different risk from a hauler crossing state lines. Radius matters. So does the cargo, which is why <a href="/industries/transportation">transportation</a> accounts separate cargo liability from auto liability. Auto pays for damage you cause with the vehicle. Cargo pays for the goods you were carrying. They are not the same limit.</p>
        <p>Employees who drive need to be listed or fit the policy’s driver definition. A new driver with a poor record can change the price or the eligibility of the whole fleet. Tell us before they get the keys. We would rather re-quote than discover the driver at claim time.</p>
        <p>Contracts add limit requirements. A general contractor may want a higher auto liability limit than your current policy shows, plus an additional insured on the auto form. That is a different endorsement from the one on <a href="/business-insurance/general-liability">general liability</a>. A <a href="/business-insurance/commercial-umbrella">commercial umbrella</a> can sit over both when the contract’s number is larger than the underlying auto limit, but only if the umbrella follows the auto and the underlying limit meets the umbrella’s minimum.</p>`,
      },
      {
        h2: 'How we quote commercial auto.',
        html: `<p>Driftstone shops commercial auto with multiple A-rated carriers because fleet and one-truck appetites differ. A carrier happy to write a plumber’s truck may not write hot food delivery or a box truck. Independence is the point. The owner spent four years at a captive agency and opened this practice so a single company’s guidelines would not be the whole answer. We re-shop at renewal. Drivers change, vehicles get replaced, and a renewal that was never re-marketed drifts.</p>
        <p>The process is the same three steps: what you drive and who drives it, a market check that usually comes back within one business day, and a choice you make without a pitch to stay with a house carrier. Send registrations if you have them, and say how the vehicles earn their keep. Qualifying businesses can add the free AI-powered coverage audit if auto is one piece of a larger program and you want a second look at how the policies fit together.</p>
        <p class="callout"><a href="#quote">Request a commercial auto quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. Households that only need personal auto should use the <a href="/personal-insurance#auto">personal insurance</a> page.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Can I use my personal auto policy for my work truck?',
        a: 'Sometimes, if the use is truly incidental and the personal carrier will rate it that way. Delivery, job-site work, hauling tools for pay, and employees driving the vehicle are uses many personal policies limit or exclude. If the truck earns revenue, ask for a commercial auto quote before you assume the family policy follows it.',
      },
      {
        q: 'What is hired and non-owned auto?',
        a: 'Hired auto covers liability when the business rents or borrows a vehicle. Non-owned auto covers liability when employees use their own cars for work. It does not cover damage to the employee’s car, and it does not replace their personal policy. It fills a gap in the business’s liability.',
      },
      {
        q: 'Does commercial auto cover the tools in the truck?',
        a: 'Usually no. Auto physical damage covers the vehicle. Tools, equipment, and the goods you are hauling are typically inland marine, property, or cargo coverage. List them separately so a theft is not a surprise exclusion.',
      },
      {
        q: 'Do you write larger fleets and long-haul trucking?',
        a: 'We place commercial autos for California businesses, including more than one vehicle. Long-haul and for-hire interstate trucking has filings and cargo needs that are a different underwriting class from a local work truck. Tell us the radius and whether you haul for hire. We will say whether it is an account we can shop.',
      },
      {
        q: 'How quickly can you quote a truck?',
        a: 'With drivers, VINs or registrations, and garaging ZIP codes, quotes usually come back within one business day. A fleet schedule or a young driver with a record can add time because the carrier is underwriting people, not just a vehicle.',
      },
    ],
  }),

  page({
    crumb: "Business owner's policy",
    path: '/business-insurance/business-owners-policy',
    navLabel: "Business owner's policy",
    title: "Business Owner's Policy (BOP) in California | Driftstone",
    description:
      "A California business owner's policy packages liability and property when you qualify. Independent advice on when a BOP fits — and when it does not.",
    eyebrow: "Business owner's policy",
    h1: "A business owner's policy, when it fits.",
    lede:
      'A BOP packages general liability and commercial property, often with business income, into one contract for businesses the carrier is willing to treat as a package. The useful question is whether you are that business.',
    cta: 'Ask about a BOP',
    serviceName: "Business owner's policy insurance",
    pageLabel: "Business owner's policy",
    relatedTitle: 'When a package is not the right shape',
    related: [
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'The liability half of a BOP, written alone when a package is declined.' },
      { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'Buildings, contents, and business income in more detail.' },
      { href: '/industries/retail', title: 'Retail', text: 'Shops that often qualify for a BOP, in person and online.' },
      { href: '/industries/contractors', title: 'Contractors', text: 'A class that often needs separate policies instead of a BOP.' },
    ],
    sections: [
      {
        h2: 'What gets packaged.',
        html: `<p>A business owner’s policy is a package. The core is <a href="/business-insurance/general-liability">general liability</a> plus <a href="/business-insurance/commercial-property">property</a> — the building if you own it, business personal property if you do not, and often tenant improvements. Many forms include business income and extra expense, or offer them, so a covered shutdown has a path to replace rent and payroll for a stated period. Equipment breakdown, signs, and valuable papers show up as options. The form is standardized in shape and then customized by endorsement. “I have a BOP” does not tell a landlord which endorsements you bought.</p>
        <p>The sales pitch for a package is convenience and a price that beats buying the pieces apart. Sometimes that is true. Sometimes the package is cheaper because it is narrower, or because the carrier will only offer it to classes with a loss history they like. We compare the package to separate policies when both exist. Cheaper is not the goal if the business income limit would not cover a month of rent.</p>`,
      },
      {
        h2: 'Who often qualifies, and who often does not.',
        html: `<p>Small retailers, offices, and some service firms are the businesses BOPs were drawn for. A shop with inventory, a design studio, a property manager’s office — these are the conversations where we start by asking whether a package is eligible. <a href="/industries/retail">Retail</a> and <a href="/industries/professional-services">professional services</a> pages go further on those classes. Eligibility still depends on revenue, location, construction, and what you sell.</p>
        <p>Contractors are the clearest “often not.” Job-site liability, subcontractors, and tools that move do not fit the storefront assumptions in a BOP. Many carriers will not offer one, and a declined package is not a moral judgment. It is a signal to write <a href="/industries/contractors">liability, property, auto, and tools</a> as separate forms. Restaurants with commercial cooking are frequently outside BOP appetite too, because of fire and grease. Habitational schedules — apartment buildings — are their own world. A BOP is a poor label for a fourplex. <a href="/industries/real-estate">Landlord property</a> is the better frame.</p>
        <p>Workers’ compensation is not inside a BOP. Professional liability usually is not, except as an optional endorsement that is often too thin for a firm whose product is advice. Cyber may be offered as an add-on with sublimits that look comforting and respond narrowly. Read the sublimit. If the contract asks for a real cyber or errors-and-omissions limit, buy the standalone policy.</p>`,
      },
      {
        h2: 'Business income, limits, and the pieces people skip.',
        html: `<p>The property limit has to reflect replacement cost or the valuation the form uses, not a guess from a tax bill. Coinsurance clauses penalize underinsurance. If you insure the contents for half of what it would cost to replace them, a partial loss can pay less than half. We would rather set the limit against a real inventory and a real equipment list.</p>
        <p>Business income has a limit and usually a waiting period. The waiting period is the time you absorb before the coverage responds. The limit is how much, and for how long, the policy will contribute. A retailer in a building that would take months to rebuild after a fire needs a different number than a consultant who could work from another room tomorrow. Extra expense — the cost to keep operating, not just the income you lost — is the companion coverage. Ask for both if staying open matters.</p>
        <p>Liability limits on a BOP are still general liability limits. A contract that wants an additional insured, a waiver, or a higher total limit needs the same endorsements it would need on a standalone policy. A <a href="/business-insurance/commercial-umbrella">commercial umbrella</a> can sit over the BOP’s liability when the package limit is not enough. The umbrella does not fix a property limit that is too low.</p>`,
      },
      {
        h2: 'How we decide whether to quote a BOP.',
        html: `<p>We start with the operation, not the product name. If a package market wants the class, we quote it alongside any monoline alternative that is actually available, from more than one A-rated carrier. Driftstone is independent. The owner came out of four years at a captive agency specifically so a client would not be stuck with the one package a single company felt like selling. If the honest answer is that you do not qualify, we say that and quote the separate lines. Usually you hear back within one business day.</p>
        <p>Renewal is when packages go stale. Revenue grew, you added a location, you started installing what you used to only sell. The BOP that fit the original application may exclude the new work. We re-shop and we re-read. Qualifying businesses can also request the free AI-powered coverage audit if the package has been in a drawer and you want a structured list of questions before the renewal meeting.</p>
        <p class="callout"><a href="#quote">Request a BOP quote</a> or call <a href="tel:+14423595632">442-359-5632</a>. If you already know you need separate policies, the <a href="/business-insurance">business insurance hub</a> maps them.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Is a BOP the same as general liability?',
        a: 'No. A business owner’s policy includes general liability and property, and often business income. General liability alone does not cover your building, inventory, or equipment. If someone offers you “a BOP” and the proposal has no property limit, ask what you are actually buying.',
      },
      {
        q: 'Does a BOP include workers’ compensation?',
        a: 'No. Workers’ compensation is a separate policy and, for California employers, a separate legal requirement. A package quote that looks complete and omits comp is not complete if you have employees.',
      },
      {
        q: 'I am a contractor. Can I get a BOP?',
        a: 'Some very light service classes can. Most job-site contractors cannot, or should not, because the form is built for premises and a limited operation, not for subcontractors and completed work at other people’s buildings. We will check eligibility and, if a BOP is the wrong tool, quote liability and the other lines separately.',
      },
      {
        q: 'What business income limit do I need?',
        a: 'Enough to cover the income you would lose, and the extra costs of operating, for a realistic repair period after a covered loss. Rent, payroll you would keep paying, and how long your building or a key supplier would actually take are the inputs. A default limit on a package is a starting point, not an answer.',
      },
      {
        q: 'Will you tell me if a separate policy is better?',
        a: 'Yes. That is the job. If a monoline property and liability placement is broader or the only thing a carrier will write, we will show it next to the package. You choose. We re-shop the winner at renewal.',
      },
    ],
  }),
];
