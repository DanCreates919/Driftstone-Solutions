// Real estate, transportation, and assisted living / senior care.

const SITE = 'https://driftstoneinsurance.com';

function page(partial) {
  return Object.assign(
    {
      url: SITE + partial.path,
      form: 'business',
      group: 'industry',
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
    crumb: 'Real estate and property managers',
    path: '/industries/real-estate',
    navLabel: 'Real estate and property managers',
    title: 'Real Estate & Property Manager Insurance | Driftstone',
    description:
      'Insurance for California landlords, property managers, and real estate professionals. Property, liability, E&O, and umbrella from an independent agency.',
    eyebrow: 'Real estate and property',
    h1: 'Insurance for property owners and managers.',
    lede:
      'A rental is not a homeowners policy with the mailing address changed. Property managers and real estate professionals add errors and omissions on top of the building. Driftstone places both, for owners in California who want the policies read together.',
    cta: 'Get a property quote',
    serviceName: 'Real estate and property manager insurance',
    pageLabel: 'Real estate and property managers',
    relatedTitle: 'Related coverage',
    related: [
      { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'Buildings, loss of rents, and the perils a landlord form has to name.' },
      { href: '/business-insurance/professional-liability', title: 'Professional liability', text: 'E&O for managers and brokers when the claim is about the service.' },
      { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'Higher premises limits for habitational schedules.' },
      { href: '/personal-insurance#home', title: 'Home insurance', text: 'The policy for a house you live in, which is a different contract.' },
    ],
    sections: [
      {
        h2: 'Landlord property is its own form.',
        html: `<p>A building you rent to others — a house, a small multifamily, a commercial suite — belongs on a landlord or commercial property policy. A homeowners policy assumes you live there. The moment the occupancy changes, the contract you bought for your residence is the wrong contract. Coverages landlords actually use include the building, loss of rents when a covered loss makes the unit unrentable, and premises liability for injuries on the property. Tenant improvements, who insures appliances, and who carries liability for a unit are lease questions. Send the lease if the building is commercial. For a single-family rental, a clear description of occupancy is enough to start.</p>
        <p><a href="/business-insurance/commercial-property">Property</a> underwriting in California cares about construction, updates, roof, and wildfire exposure. A rental in coastal Carlsbad and a rental near brush in inland North County are different submissions. Vacancy matters. A building sitting empty is often restricted after a stated number of days. If you are between tenants, say so before a loss finds the condition for you. Habitational schedules — apartments — are a class many carriers have narrowed. We shop multiple A-rated markets because one company’s habitational guidelines are not the whole market. If nobody we have will write a particular building, we will tell you.</p>`,
      },
      {
        h2: 'Premises liability and umbrellas.',
        html: `<p>People fall on walks, pool decks, and stairs. That is <a href="/business-insurance/general-liability">general liability</a>, sometimes included in a landlord package and sometimes written separately. Additional insured requests show up when a property manager, a lender, or an HOA wants to be named. An <a href="/business-insurance/commercial-umbrella">umbrella</a> is the usual way to get past the primary limit when the building’s severity — multiple units, a pool, a commercial tenant mix — makes a million dollars look thin. The umbrella has to schedule the locations. Adding a building to the property policy and forgetting the umbrella is a renewal mistake we look for.</p>
        <p>Owners who also live in one unit of a small property need the owner-occupied piece and the rental piece described accurately. Mixing them casually is how a claim lands in the gap. If the “property business” is really a home you live in and we are only talking about your household auto and home, the <a href="/personal-insurance">personal insurance</a> page is the better start.</p>`,
      },
      {
        h2: 'Property managers and real estate E&O.',
        html: `<p>Managing property for others is a professional service. Allegations about maintenance decisions, trust accounting, fair housing process, or a botched notice are <a href="/business-insurance/professional-liability">professional liability</a> allegations, not slip-and-fall allegations. Brokers and agents have their own E&O habits, sometimes required by a brokerage or a network, with claims-made terms and a retroactive date you should not reset by accident. Driftstone treats real estate E&O as part of the professional liability work we feature, and we keep it distinct from the building policy. One certificate that blurs them does nobody a favor.</p>
        <p>Funds moving on a closing or a rent roll add a <a href="/business-insurance/cyber-liability">cyber and funds-transfer</a> question. Wire fraud on real estate transactions is common enough that we ask about callback procedures. Crime or fidelity coverage for a manager who holds client funds is a separate ask. If you hold deposits, say so. We will tell you which form addresses employee dishonesty and which one does not.</p>`,
      },
      {
        h2: 'Staff, vendors, and how we place the account.',
        html: `<p>In-house maintenance employees are <a href="/business-insurance/workers-compensation">workers’ compensation</a> employees in California. Vendors who carry their own insurance should hand you certificates; uninsured labor has a way of becoming your audit. On-site managers who drive between buildings raise <a href="/business-insurance/commercial-auto">commercial auto</a> or hired and non-owned auto. A portfolio does not stay tidy on its own.</p>
        <p>The owner of Driftstone spent four years at a captive agency. Habitational and real estate classes are exactly where a single carrier’s appetite changes with the market cycle. Independence means we re-shop the buildings and the E&O at renewal instead of accepting a non-renewal as a surprise. The process is three steps and low pressure. List the addresses, the use, and whether you manage for others or only own. We quote, usually within one business day for a straightforward schedule, longer if a carrier wants inspections. You choose.</p>
        <p>Qualifying businesses can add the free AI-powered coverage audit when policies were bought building by building and nobody has compared limits, loss of rents, and E&O in one pass. Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a quote</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Can I keep my homeowners policy if I rent the house out?',
        a: 'Usually no. A homeowners policy is for a residence you occupy. Turning it into a rental is a change of occupancy that most forms exclude or restrict. A landlord policy is the replacement. Tell us before the tenant moves in, not after a loss.',
      },
      {
        q: 'Do property managers need their own insurance if the owner has a building policy?',
        a: 'Yes, for the management services. The owner’s property policy covers the building and premises liability as that form defines them. It does not cover the manager’s professional errors. Managers also get asked to show their own liability and, if they have employees, workers’ compensation.',
      },
      {
        q: 'What is loss of rents?',
        a: 'It replaces rental income you lose when a covered property loss makes the unit unrentable during repairs. It is not the same as a tenant failing to pay rent. Vacancy conditions can limit it. The limit should reflect actual rent and a realistic repair time.',
      },
      {
        q: 'Do you insure HOAs and larger apartment buildings?',
        a: 'We place habitational and association-style risks when a carrier we have will write the schedule. Larger buildings and HOAs are more underwritten than a single-family rental, and some are outside current appetite. Describe the property. We will say whether we can shop it.',
      },
      {
        q: 'Is earthquake included on a landlord policy?',
        a: 'Typically no. Earthquake is excluded on standard property forms and has to be requested separately if you want a quote for it. The same is often true of flood. We will not let a quote imply those perils are included when they are not.',
      },
    ],
  }),

  page({
    crumb: 'Transportation',
    path: '/industries/transportation',
    navLabel: 'Transportation',
    title: 'Transportation Insurance in California | Driftstone',
    description:
      'Commercial auto, cargo, and workers’ comp for California delivery and local hauling. Independent quotes, usually within one business day.',
    eyebrow: 'Transportation and logistics',
    h1: 'Insurance for trucks and transportation.',
    lede:
      'If a vehicle earns its keep by moving people, tools, or goods, it is a commercial auto conversation. Cargo, drivers, and radius decide which market will even offer a quote.',
    cta: 'Get a transportation quote',
    serviceName: 'Transportation and commercial auto insurance',
    pageLabel: 'Transportation',
    relatedTitle: 'The forms behind a trucking quote',
    related: [
      { href: '/business-insurance/commercial-auto', title: 'Commercial auto', text: 'Liability and physical damage for vehicles used in the business.' },
      { href: '/business-insurance/workers-compensation', title: "Workers' compensation", text: 'Drivers and helpers who are employees.' },
      { href: '/business-insurance/commercial-umbrella', title: 'Commercial umbrella', text: 'Higher auto limits when a contract or a broker requires them.' },
      { href: '/industries/contractors', title: 'Contractors and trades', text: 'Work trucks that support a trade rather than a for-hire hauler.' },
    ],
    sections: [
      {
        h2: 'Auto liability is not cargo, and neither is a personal policy.',
        html: `<p><a href="/business-insurance/commercial-auto">Commercial auto</a> pays for injury and damage you cause with the vehicle, and for the vehicle itself if you buy physical damage. Cargo coverage pays for the goods you were hired to carry. A produce distributor, a courier, and a contractor hauling their own tools are three different cargo answers — the contractor’s tools are often inland marine, not motor truck cargo. We separate them on the quote so a stolen load and a wrecked truck are not assumed to be one limit.</p>
        <p>Personal auto is the wrong home for this exposure when the use is delivery or hauling for pay. The exclusion is standard enough that we start the conversation on a commercial form unless you tell us the use is truly incidental. Hired and non-owned auto matters for companies that dispatch people in their own cars. It does not insure the employee’s car. It insures the company’s liability.</p>`,
      },
      {
        h2: 'Radius, drivers, and what “for hire” means.',
        html: `<p>Where the truck goes is an underwriting fact. A van that stays in San Diego County is not a long-haul tractor. Radius, the commodity, and whether you haul for hire or only move your own goods decide the market. For-hire interstate trucking can involve federal filings that a local delivery account never sees. Driftstone will ask. If the account needs filings or cargo limits we cannot place, we will say so rather than write a local auto policy and call it trucking.</p>
        <p>Drivers are the other half. Motor vehicle records, experience, and who is allowed to drive belong on the application. A new hire with a poor record can change the fleet’s eligibility. Tell us before they are dispatched. Owner-operators contracted to you raise a certificate question: whose auto, whose cargo, whose <a href="/business-insurance/workers-compensation">workers’ compensation</a>. A 1099 label does not answer it. If they are your employees, California comp applies. If they are truly independent and insured, keep the certificates.</p>`,
      },
      {
        h2: 'Contracts, brokers, and umbrellas.',
        html: `<p>Shippers and freight brokers ask for auto limits, additional insured wording, and cargo limits in writing. A <a href="/business-insurance/commercial-umbrella">commercial umbrella</a> is how many accounts reach the auto limit the contract names, provided the underlying auto limit meets the umbrella’s minimum and the umbrella follows auto. Not every umbrella will. We quote them together when the contract is the reason the limit exists.</p>
        <p><a href="/business-insurance/general-liability">General liability</a> still has a job — premises at a yard, or operations that are not the use of an auto. Loading and unloading can sit on a boundary between auto and general liability depending on the forms. We do not pretend the boundary is identical at every carrier. We read the one we are offering.</p>`,
      },
      {
        h2: 'How an independent agency shops a fleet.',
        html: `<p>Commercial auto appetite is uneven. A carrier that writes a plumber’s truck may decline hotshot delivery or a box truck with a young driver. A captive agency offers the carrier it has. Driftstone offers the carriers that will write the radius and the commodity, and we re-shop at renewal when drivers and units change. The owner spent four years at a captive agency. Fleet accounts are a poor place to have only one set of guidelines.</p>
        <p>Three steps. Send the vehicle list, the drivers, the radius, and what you haul. We shop and usually respond within one business day for a simple schedule. You choose. Certificates for a shipper follow binding, with the wording the policy allows. Qualifying businesses can add the free AI-powered coverage audit if auto, cargo, and comp were placed at different times and you want a single list of questions before renewal.</p>
        <p class="callout">Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a transportation quote</a>. The statewide map of lines is on <a href="/business-insurance">business insurance</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Do I need cargo coverage if I only deliver my own products?',
        a: 'If the goods are yours, the question is property or inland marine, not motor truck cargo written for a for-hire carrier. A retailer delivering its own orders and a trucker hauling a customer’s freight buy different forms. Tell us whose goods are in the vehicle.',
      },
      {
        q: 'Can my employees use their own cars to deliver?',
        a: 'They can, and it creates a non-owned auto exposure for the business. Their personal policies may exclude delivery. Non-owned auto liability does not repair their car. If delivery is regular, a company vehicle on a commercial policy is often the cleaner structure. Describe the pattern and we will quote what matches.',
      },
      {
        q: 'What is a radius, and why does it matter?',
        a: 'It is how far the vehicle operates from its garaging location. Local, intermediate, and long-haul are underwritten differently, at different prices, with different filing needs. Understating the radius to get a lower premium is an application problem that shows up at claim time. Use the distance you actually run.',
      },
      {
        q: 'Do you handle interstate trucking filings?',
        a: 'Only when the placement we can make includes them. Many local and regional California accounts do not need federal filings. If you haul for hire across state lines, say so at the start. We will tell you whether that account is one we can shop or one that needs a specialist we are not.',
      },
      {
        q: 'How is a contractor’s work truck different?',
        a: 'The auto exposure is similar. The cargo is often the contractor’s own tools, which belong on an equipment form, and the liability includes the job site on a general liability policy. A for-hire hauler’s quote is centered on auto, cargo, and broker contracts. Both are welcome. They are not the same application.',
      },
    ],
  }),

  page({
    crumb: 'Assisted living and senior care',
    path: '/industries/assisted-living',
    navLabel: 'Assisted living and senior care',
    title: 'Assisted Living & Senior Care Insurance | Driftstone',
    description:
      'Insurance for California assisted living and senior care: professional liability, abuse and molestation, general liability, property, and workers’ comp.',
    eyebrow: 'A Driftstone specialty',
    h1: 'Assisted living and senior care insurance.',
    lede:
      'Residential care and senior care operations in California carry a stack of liability that a generic business package does not describe. Professional liability, abuse and molestation, general liability, property, and workers’ compensation each answer a different allegation.',
    cta: 'Talk with us about care coverage',
    serviceName: 'Assisted living and senior care insurance',
    pageLabel: 'Assisted living and senior care',
    relatedTitle: 'The lines on a care account',
    related: [
      { href: '/business-insurance/professional-liability', title: 'Professional liability', text: 'How claims-made forms and services definitions work.' },
      { href: '/business-insurance/general-liability', title: 'General liability', text: 'Visitors and premises, and what it often excludes.' },
      { href: '/business-insurance/workers-compensation', title: "Workers' compensation", text: 'Caregiving staff and the audit that follows payroll.' },
      { href: '/business-insurance/commercial-property', title: 'Commercial property', text: 'The building, contents, and business income for a community.' },
    ],
    sections: [
      {
        h2: 'Start with the license and the services.',
        html: `<p>California assisted living communities are typically licensed as residential care facilities for the elderly by the Department of Social Services, Community Care Licensing. Home care organizations are licensed under a different scheme. Skilled nursing and home health are medical operations with different underwriting. Driftstone’s work in this specialty starts by asking which license you hold and which services you actually provide — meals, activities, assistance with daily living, medication management within what the license allows, memory care, transportation of residents. A quote built on the marketing brochure instead of the license is the wrong quote.</p>
        <p>This is a specialty we feature. It is not the whole agency. Contractors, restaurants, retailers, professional firms, landlords, and households are the rest of the practice. Care accounts get a more specific conversation because the forms are more specific, not because everything else is an afterthought.</p>`,
      },
      {
        h2: 'Professional liability for the care itself.',
        html: `<p><a href="/business-insurance/professional-liability">Professional liability</a> is the policy for allegations about the service: supervision, a plan of care, a failure to respond, an elopement, a fall tied to the care rather than to a broken sidewalk. The form is claims-made in most of these markets. The retroactive date has to be preserved if you change carriers. The definition of services has to match the license. A consultant’s E&O policy with the community’s name on the declarations is not a care form.</p>
        <p>Defense often sits inside the limit. A long claim spends the same dollars as a settlement. Contractual requirements from a landlord, a lender, or a referral partner should be read against that structure. We will tell you when a limit that looks sufficient on a certificate is thinner once defense is included.</p>`,
      },
      {
        h2: 'Abuse and molestation is not assumed to be inside general liability.',
        html: `<p>Allegations of abuse or molestation are a known, serious exposure in any setting where people care for vulnerable residents. Many <a href="/business-insurance/general-liability">general liability</a> forms exclude those allegations or cap them with a sublimit that is easy to overlook. Coverage may be endorsed onto a liability policy, written with the professional form, or offered as its own coverage, depending on the carrier. The only acceptable approach is to ask for it by name and read the answer. Assuming a package “includes everything a care home needs” is how communities discover the exclusion after a report.</p>
        <p>General liability still has a job. A visitor who falls, a vendor injured in a way that is not a workplace injury, damage to property that is not yours — those are premises and operations questions. Residents’ property may need a limited form of its own if you are responsible for it. We separate the premises claim from the care claim so each has a policy that is willing to respond.</p>`,
      },
      {
        h2: 'Property, staff, and the way we place the account.',
        html: `<p>The building, commercial kitchen, laundry, and furnishings are <a href="/business-insurance/commercial-property">property</a>. Business income or extra expense matters because residents cannot simply pause while a kitchen is rebuilt. Equipment breakdown is worth asking about when operations depend on commercial systems. Earthquake and flood are typically separate. We will say what is not in the quote.</p>
        <p>Caregiving staff means <a href="/business-insurance/workers-compensation">workers’ compensation</a>. Staffing ratios and turnover make payroll estimates drift. Class codes for residential care are not clerical codes. Vehicles that transport residents are <a href="/business-insurance/commercial-auto">commercial auto</a>, with drivers listed. A personal auto policy is not a resident-transport policy.</p>
        <p>Markets for senior care are specialized. Driftstone shops the ones that will write the license and the services, across multiple A-rated carriers, because a captive appointment either has this class or it does not. The owner spent four years at a captive agency before going independent. This is one of the classes where that difference is practical. We re-shop at renewal, keep an eye on retroactive dates, and issue certificates that list the coverages you actually bought — including abuse and molestation when it is on the policy, and not when it is not.</p>
        <p>The process is the same three steps, handled carefully. Tell us the license, the bed or client count, the services, and the staffing. We shop. You choose, without a pitch to take an unfit form because it was fast. Quotes can take longer than a simple shop policy when a carrier wants a supplemental application. We would rather say that than pretend every care account prices in an afternoon. Qualifying operators can add the free AI-powered coverage audit if policies are already in force and you want a structured list of questions — especially whether abuse and molestation and professional liability are actually scheduled.</p>
        <p class="callout">Call <a href="tel:+14423595632">442-359-5632</a> or <a href="#quote">request a conversation</a>. For the broader book, see <a href="/business-insurance">California business insurance</a>.</p>`,
      },
    ],
    faqs: [
      {
        q: 'Which senior care operations do you work with?',
        a: 'Assisted living and other residential care facilities for the elderly, and similar senior care operations, are the specialty. Home care and skilled nursing are different licenses and different underwriting. Tell us the license you hold. If it is outside what we place, we will say so.',
      },
      {
        q: 'Does general liability include abuse and molestation coverage?',
        a: 'Often it does not, or it includes only a sublimit. You should see the coverage named on the quote, with its limit and any exclusion. Do not rely on a general statement that the package is complete. We ask the market for the coverage explicitly and show you the answer.',
      },
      {
        q: 'Why is professional liability separate from general liability?',
        a: 'General liability addresses injury and property damage in the way a premises policy does, such as a visitor who falls. Professional liability addresses allegations about the care and services. Communities routinely need both, plus workers’ compensation for staff and property coverage for the building.',
      },
      {
        q: 'What information do you need for a quote?',
        a: 'The license type, location, number of residents or clients, services provided, staffing and payroll, whether you transport residents, and any current policies including their retroactive dates. Loss history matters. With a complete picture we shop multiple markets. Supplemental questions can add time, and we will tell you when that is the case.',
      },
      {
        q: 'Can the free coverage audit look at a care program?',
        a: 'Qualifying businesses can request the free AI-powered coverage audit alongside a quote. For a care community it is a way to list questions about professional liability, abuse and molestation, property, and workers’ compensation in one place. It is not a licensing review and not a promise that a claim will be paid. The policies still have to be read.',
      },
    ],
  }),
];
