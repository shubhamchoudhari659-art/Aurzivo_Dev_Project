const insightReferences = {
  googleSeo: {
    label: 'Google Search Central: SEO Starter Guide',
    href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
  },
  searchConsole: {
    label: 'Google Search Console: Getting started',
    href: 'https://developers.google.com/search/docs/monitor-debug/search-console-start',
  },
  coreWebVitals: {
    label: 'Google Search Central: Core Web Vitals',
    href: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
  },
  wcag: {
    label: 'W3C: WCAG 2.2 quick reference',
    href: 'https://www.w3.org/WAI/WCAG22/quickref/',
  },
  aiRisk: {
    label: 'NIST: AI Risk Management Framework',
    href: 'https://www.nist.gov/itl/ai-risk-management-framework',
  },
  adsPolicy: {
    label: 'Google Ads: Third-party policies',
    href: 'https://support.google.com/adspolicy/answer/6086450?hl=en',
  },
  playwright: {
    label: 'Playwright: Introduction to end-to-end testing',
    href: 'https://playwright.dev/docs/intro',
  },
  selenium: {
    label: 'Selenium: WebDriver documentation',
    href: 'https://www.selenium.dev/documentation/webdriver/',
  },
  solarPortal: {
    label: 'National Portal for Rooftop Solar',
    href: 'https://pmsuryaghar.gov.in/',
  },
  mnreSolar: {
    label: 'Ministry of New and Renewable Energy: Solar',
    href: 'https://mnre.gov.in/solar/',
  },
  msedcl: {
    label: 'MSEDCL (Mahavitaran) consumer portal',
    href: 'https://www.mahadiscom.in/',
  },
  doeSolar: {
    label: 'U.S. Department of Energy: Homeowner’s Guide to Solar',
    href: 'https://www.energy.gov/cmei/systems/homeowners-guide-solar',
  },
};

export const insightPosts = [
  {
    slug: 'business-website-cost',
    title: 'How Much Does a Business Website Cost?',
    category: 'Websites & Software',
    excerpt: 'Understand the scope, features and ongoing costs that shape a website project before requesting a quote.',
    description: 'Learn what affects business website costs, from page count and custom features to content, hosting and ongoing support.',
    ctaPath: '/digital#digital-1',
    ctaLabel: 'Explore digital services',
    checklistTitle: 'Prepare a useful website project brief',
    checklist: ['List the pages, audiences and actions the site must support.', 'Separate launch requirements from optional integrations or later phases.', 'Ask who owns the domain, source files, content, hosting and post-launch updates.'],
    faqs: [
      ['What affects a business website quote most?', 'Scope is usually shaped by page types, custom functionality, content readiness, integrations, accessibility and the support agreed after launch. Ask providers to price the same written brief.'],
      ['Can a website quote be based only on page count?', 'Page count is one input, but two pages can require very different design, data, checkout or integration work. Describe what each page needs to do.'],
      ['Are hosting and maintenance included?', 'They may be separate. Ask who manages the domain, hosting, backups, security updates and content changes, and what each recurring fee covers.'],
    ],
    relatedSlugs: ['professional-business-website', 'software-test-automation'],
    references: [insightReferences.googleSeo, insightReferences.coreWebVitals],
    sections: [
      {
        heading: 'There is no single price for every website',
        paragraphs: [
          'A useful estimate starts with the purpose of the website. A small informational site, an online shop and a custom web application have different requirements, even if they all use the word “website”.',
          'The final scope can also depend on how much content already exists, which languages are needed, and whether the project needs integrations with other tools.',
        ],
      },
      {
        heading: 'What can change the project scope?',
        paragraphs: [
          'Page count, custom layouts, product catalogues, payment flows, booking forms, user accounts and integrations can affect the design and development work. Content writing, image preparation, accessibility checks and migration from an older site may also need to be planned.',
          'After launch, domain registration, hosting, security updates, backups and content changes may have separate recurring or support costs. Ask which items are included and who will manage them.',
        ],
      },
      {
        heading: 'Compare proposals by deliverables',
        paragraphs: [
          'Ask for a written scope that lists pages, features, revision rounds, launch requirements, ownership of source files and post-launch support. A clear scope makes proposals easier to compare than a headline price alone.',
          'AURZIVO discusses digital projects remotely with enquiries from across India and international markets. Share your goals and required features to discuss an appropriate scope.',
        ],
      },
    ],
  },
  {
    slug: 'ai-automation-small-business',
    title: 'Benefits of AI Automation for Small Businesses',
    category: 'AI & Automation',
    excerpt: 'Find practical tasks to automate, where human review matters and how to start with a small, measurable workflow.',
    description: 'Explore practical AI automation uses for small businesses, including repetitive workflows, human review, privacy and careful pilots.',
    ctaPath: '/digital#digital-2',
    ctaLabel: 'Explore digital services',
    checklistTitle: 'Map a workflow before automating it',
    checklist: ['Write down the trigger, input, expected output and process owner.', 'List exceptions and decisions that must remain with a person.', 'Record a baseline for time, error rate and hand-offs before a pilot.'],
    faqs: [
      ['Which small-business tasks are good automation candidates?', 'Start with repetitive, clearly defined work such as routing enquiries or preparing a draft summary. A stable rule-based workflow may be a better fit than AI.'],
      ['Should AI make customer or financial decisions automatically?', 'Keep a human responsible for consequential decisions. Set review points, escalation paths and limits before connecting a tool to customer-facing workflows.'],
      ['How can a team tell whether a pilot helped?', 'Compare the pilot with a documented baseline, including completion time, errors, exceptions and maintenance effort. Do not rely on time saved alone if quality changes.'],
    ],
    relatedSlugs: ['software-test-automation', 'professional-business-website'],
    references: [insightReferences.aiRisk],
    sections: [
      {
        heading: 'Start with repetitive work',
        paragraphs: [
          'Small teams often spend time moving information between forms, spreadsheets, inboxes and internal tools. Automation can help route enquiries, prepare draft summaries or organize routine information when the process is clearly defined.',
          'AI is not the right answer for every task. A stable rule-based workflow may be simpler and easier to verify than a generative AI feature.',
        ],
      },
      {
        heading: 'Keep people responsible for decisions',
        paragraphs: [
          'Treat generated text and extracted information as drafts that need review, especially when they affect customers, money, eligibility or sensitive data. Define which actions can happen automatically and which need a person to approve them.',
          'Review what data a tool receives, where it is stored and who can access it. Avoid sending confidential customer or business information to a service unless its terms and your policies allow it.',
        ],
      },
      {
        heading: 'Pilot one process and measure it',
        paragraphs: [
          'Choose one recurring task, record how it works today, and test an automation with a small group. Check accuracy, exception handling and the time needed to maintain it before expanding.',
          'AURZIVO can discuss chatbot, spreadsheet and business-process automation enquiries with businesses in India and internationally.',
        ],
      },
    ],
  },
  {
    slug: 'professional-business-website',
    title: 'Why Every Business Needs a Professional Website',
    category: 'Websites & Software',
    excerpt: 'A practical website can give customers a reliable place to understand your services and choose a next step.',
    description: 'See how a professional business website can explain services, answer customer questions and make enquiry steps clear.',
    ctaPath: '/digital#digital-1',
    ctaLabel: 'Explore website services',
    checklistTitle: 'Check whether a business website answers the essentials',
    checklist: ['Can a visitor quickly understand what the business offers and who it serves?', 'Are contact options, service boundaries and next steps accurate?', 'Can people navigate and complete the main task on a phone and with assistive technology?'],
    faqs: [
      ['What should a professional business website include?', 'At minimum, make the business, its current services, contact route and next step clear. Add other pages only when they help a real customer decision.'],
      ['Why does mobile usability matter?', 'Many visitors use phones, so check readable text, clear tap targets, fast-loading pages and forms that are practical on a small screen.'],
      ['Will a new website guarantee search traffic or leads?', 'No. A website is one part of discovery and conversion. Useful content, technical accessibility, a relevant offer and reliable follow-up also matter; results are not guaranteed.'],
    ],
    relatedSlugs: ['business-website-cost', 'choose-digital-marketing-agency'],
    references: [insightReferences.googleSeo, insightReferences.wcag, insightReferences.coreWebVitals],
    sections: [
      {
        heading: 'Give customers a clear source of information',
        paragraphs: [
          'A website lets a business present its services, service area, contact details and working process in one place. This helps visitors understand what is offered without relying only on a social profile or a forwarded message.',
          'Keep information current. Outdated contact details or unclear service boundaries can create confusion rather than confidence.',
        ],
      },
      {
        heading: 'Make the next step easy',
        paragraphs: [
          'Useful pages answer common questions and provide a clear way to enquire, call or message. Forms should request only the information needed to follow up, and they should confirm honestly when an enquiry has been received.',
          'A professional website should also work well on mobile, load efficiently and use accessible navigation and readable content.',
        ],
      },
      {
        heading: 'A website supports, but does not guarantee, growth',
        paragraphs: [
          'A website is one part of a broader customer experience. Helpful content, reliable delivery, appropriate marketing and responsive follow-up all matter. A website alone cannot guarantee search rankings, leads or sales.',
          'AURZIVO offers remote website and software project discussions across India and international markets.',
        ],
      },
    ],
  },
  {
    slug: 'choose-digital-marketing-agency',
    title: 'How to Choose a Digital Marketing Agency',
    category: 'Marketing & Branding',
    excerpt: 'Use clear goals, transparent access and realistic reporting to assess whether a marketing partner is a good fit.',
    description: 'A practical guide to choosing a digital marketing agency, comparing scope, account ownership, reporting and realistic outcomes.',
    ctaPath: '/digital#digital-4',
    ctaLabel: 'Explore marketing services',
    checklistTitle: 'Use a provider comparison scorecard',
    checklist: ['Compare written deliverables, exclusions, timelines and review points.', 'Confirm that the business retains appropriate access to its website, analytics and ad accounts.', 'Agree which metrics indicate progress and how attribution limits will be explained.'],
    faqs: [
      ['What should I compare when choosing an agency?', 'Compare the proposed work, relevant evidence, access and ownership terms, communication, reporting and how the provider handles uncertainty—not just a headline promise.'],
      ['Should an agency own my advertising and analytics accounts?', 'Keep the business owner in control of core accounts and grant appropriate partner access. Put access, data and asset ownership in writing.'],
      ['Should an agency guarantee rankings or leads?', 'Treat guaranteed outcomes cautiously. Ask for the method, assumptions, deliverables and reporting; search positions and lead volumes depend on factors outside a provider’s control.'],
    ],
    relatedSlugs: ['professional-business-website', 'ai-automation-small-business'],
    references: [insightReferences.adsPolicy, insightReferences.searchConsole],
    sections: [
      {
        heading: 'Define the outcome you need',
        paragraphs: [
          'Before comparing providers, describe the audience you want to reach, the product or service you offer and what a useful result would look like. The right channel depends on the business, its customers and its resources.',
          'A provider should explain what they will do, what they need from you and how progress will be reviewed.',
        ],
      },
      {
        heading: 'Keep ownership and reporting transparent',
        paragraphs: [
          'Confirm who owns advertising accounts, analytics properties, creative files and website access. Businesses should retain appropriate administrative access to their own assets.',
          'Ask how reports connect activity to agreed goals, which costs are included and how often the work will be reviewed. Be cautious of guaranteed rankings or results that are not supported by a clear method.',
        ],
      },
      {
        heading: 'Look for a realistic working relationship',
        paragraphs: [
          'A useful partner asks questions, explains trade-offs and avoids promising that one tactic will work for every business. Agree on deliverables, communication and a review point before expanding the scope.',
          'AURZIVO welcomes remote digital marketing enquiries from across India and international markets.',
        ],
      },
    ],
  },
  {
    slug: 'software-test-automation',
    title: 'Benefits of Software Test Automation',
    category: 'Software Quality',
    excerpt: 'Automation can repeat selected checks consistently, while exploratory and human-led testing remain important.',
    description: 'Learn where software test automation helps, what it cannot replace and how to choose checks that are worth maintaining.',
    ctaPath: '/digital#digital-5',
    ctaLabel: 'Explore software testing',
    checklistTitle: 'Choose a test by risk and repeatability',
    checklist: ['Identify a frequently used workflow with a clear expected result.', 'Check whether the workflow is stable enough to automate and maintain.', 'Track useful failures and time spent maintaining the test, not only test count.'],
    faqs: [
      ['Which software checks should a team automate first?', 'Consider stable, repeated workflows where a failure matters and expected results can be checked reliably. Start with a small set the team can maintain.'],
      ['Does test automation replace manual testing?', 'No. Automated checks cover the cases written into them; exploratory, usability and accessibility testing still require human judgement.'],
      ['How should a team choose a testing tool?', 'Choose against the product’s technology, team skills, CI environment, accessibility needs and maintenance capacity. Run a small proof of concept before standardizing.'],
    ],
    relatedSlugs: ['ai-automation-small-business', 'business-website-cost'],
    references: [insightReferences.playwright, insightReferences.selenium, insightReferences.wcag],
    sections: [
      {
        heading: 'Repeat important checks consistently',
        paragraphs: [
          'Automated tests can run the same selected checks after a software change. This is useful for stable, frequently used workflows where a failure would be important to catch early.',
          'API checks can validate responses and rules at a service boundary, while browser automation can cover selected user journeys. The best starting point depends on the application and its risks.',
        ],
      },
      {
        heading: 'Automation does not replace all testing',
        paragraphs: [
          'Automated checks only cover the cases they were written for. Exploratory testing, accessibility review, usability feedback and investigation of unexpected behaviour still benefit from human judgement.',
          'Tests also need maintenance as an application changes. Brittle checks can create noise, so teams should review whether each test provides reliable information.',
        ],
      },
      {
        heading: 'Choose tests by value and stability',
        paragraphs: [
          'Start with an important workflow that is repeated often and has clear expected results. Track failures, execution time and maintenance effort, then add coverage where it helps the team make safer changes.',
          'AURZIVO can discuss manual QA, API testing and browser automation enquiries remotely across India and international markets.',
        ],
      },
    ],
  },
  {
    slug: 'rooftop-solar-benefits-pune',
    title: 'Rooftop Solar Considerations for Pune Homes',
    category: 'Solar in Pune & PCMC',
    excerpt: 'Understand the site, usage and approval questions to discuss before exploring rooftop solar for a Pune home.',
    description: 'A Pune homeowner guide to rooftop solar: electricity use, roof conditions, site assessment and partner-confirmed requirements.',
    ctaPath: '/energy#solar-enquiry',
    ctaLabel: 'Start a solar enquiry',
    checklistTitle: 'Gather details for a Pune-area rooftop discussion',
    checklist: ['Collect recent electricity bills and note major daytime loads.', 'Record roof access, visible shade and any housing-society coordination needs.', 'Ask the authorized installation partner to verify site conditions, utility steps and current scheme rules.'],
    faqs: [
      ['Is every Pune rooftop suitable for solar?', 'No. Shade, roof condition, usable area, access, electrical setup and property permissions can affect suitability. A site assessment is needed.'],
      ['Can an online estimate confirm savings for my home?', 'No. Estimates depend on property-specific assumptions and current tariffs, equipment, usage and approvals. Ask the partner to explain each assumption in a written proposal.'],
      ['Does AURZIVO install solar systems?', 'No. AURZIVO coordinates solar enquiries with an installation partner. The partner must confirm technical suitability and installation details.'],
    ],
    relatedSlugs: ['choose-solar-system-capacity', 'on-grid-vs-off-grid-solar'],
    references: [insightReferences.solarPortal, insightReferences.msedcl],
    sections: [
      {
        heading: 'Begin with your home and electricity use',
        paragraphs: [
          'Before choosing a system, collect recent electricity bills and note when major appliances are usually used. Household schedules, roof space, shade and electrical conditions all affect what may be suitable.',
          'A general online estimate cannot replace a site assessment. A qualified installation partner needs to review the property and explain the options for that location.',
        ],
      },
      {
        heading: 'Check the roof and local requirements',
        paragraphs: [
          'Roof condition, usable area, orientation, shading and safe access can influence a proposed layout. The building or housing society may also have its own permissions or coordination requirements.',
          'Grid connection, metering and any applicable scheme requirements should be confirmed with the authorized installer and relevant local utility. Rules and eligibility can change.',
        ],
      },
      {
        heading: 'Get a site-specific proposal',
        paragraphs: [
          'Ask for the proposed system configuration, equipment details, expected maintenance, approvals and itemized costs in writing. Do not rely on a savings estimate until its assumptions have been explained for your property.',
          'AURZIVO coordinates solar enquiries with an installation partner in Pune and PCMC. AURZIVO does not perform solar installation; availability and final terms depend on partner assessment.',
        ],
      },
    ],
  },
  {
    slug: 'choose-solar-system-capacity',
    title: 'How to Choose a Solar System Capacity',
    category: 'Solar Planning',
    excerpt: 'Use electricity bills, daytime usage, roof conditions and backup needs to guide a conversation about system size.',
    description: 'Learn which household and site details help an authorized installer assess a suitable solar system capacity.',
    ctaPath: '/energy#solar-enquiry',
    ctaLabel: 'Start a solar enquiry',
    checklistTitle: 'Make a capacity discussion specific to the site',
    checklist: ['Bring bills that show usage across different periods and note expected changes.', 'Describe daytime loads and whether backup during outages is important.', 'Ask the partner to document roof, connection, equipment and generation assumptions.'],
    faqs: [
      ['Can monthly electricity units alone determine system capacity?', 'No. Usage timing, roof conditions, connection limits, system configuration and applicable utility requirements also matter.'],
      ['Does a larger system always provide better value?', 'Not necessarily. A suitable design depends on the property, consumption, export arrangements, costs and the owner’s priorities.'],
      ['Should I request a battery with rooftop solar?', 'That depends on backup needs and system design. Ask how the proposed configuration operates during a grid outage and what storage adds to cost and maintenance.'],
    ],
    relatedSlugs: ['3kw-vs-5kw-solar-system', 'rooftop-solar-benefits-pune'],
    references: [insightReferences.solarPortal, insightReferences.doeSolar],
    sections: [
      {
        heading: 'Review bills and usage patterns',
        paragraphs: [
          'Collect several recent electricity bills and note seasonal changes in usage. Also consider which appliances run during daylight and whether consumption is likely to change.',
          'Monthly units alone do not decide system size. The roof, electrical connection, system type and local rules also matter.',
        ],
      },
      {
        heading: 'Include roof and backup requirements',
        paragraphs: [
          'An installer should assess usable roof space, shade, structural condition and safe equipment placement. If backup during an outage matters, discuss it explicitly; a standard grid-connected system may not provide backup power.',
          'Battery storage, inverter selection and permitted connection capacity can affect the design and the overall proposal.',
        ],
      },
      {
        heading: 'Ask for assumptions in writing',
        paragraphs: [
          'Ask the partner to explain the proposed capacity, estimated generation assumptions, equipment, approvals, maintenance and total cost. Treat estimates as site-dependent rather than guaranteed outcomes.',
          'AURZIVO coordinates solar enquiries with an installation partner for Pune and PCMC; the partner confirms technical suitability and availability.',
        ],
      },
    ],
  },
  {
    slug: '3kw-vs-5kw-solar-system',
    title: '3kW vs 5kW Solar System: What to Compare',
    category: 'Solar Planning',
    excerpt: 'Compare usage, available roof area, connection limits and costs instead of choosing a capacity by a rule of thumb.',
    description: 'Compare 3kW and 5kW solar options by household usage, roof space, electrical limits and a site-specific proposal.',
    ctaPath: '/energy#solar-enquiry',
    ctaLabel: 'Start a solar enquiry',
    checklistTitle: 'Compare 3 kW and 5 kW proposals on equal terms',
    checklist: ['Compare quoted equipment, usable roof area and connection requirements.', 'Ask for the same assumptions behind generation, export and bill estimates.', 'Review total costs, warranties, approvals and maintenance—not capacity alone.'],
    faqs: [
      ['Is a 5 kW system always better than a 3 kW system?', 'No. The better fit depends on actual loads, roof and connection constraints, system type and the proposal’s assumptions.'],
      ['Does a kW rating tell me the monthly electricity output?', 'No. Capacity is not a guaranteed monthly output. Production varies with design, sunlight, shade, equipment, weather and operation.'],
      ['Can I choose system size before a site assessment?', 'You can discuss a range, but the authorized partner should confirm the final design after reviewing the property and applicable requirements.'],
    ],
    relatedSlugs: ['choose-solar-system-capacity', 'solar-subsidy-eligibility-guide'],
    references: [insightReferences.solarPortal, insightReferences.doeSolar],
    sections: [
      {
        heading: 'Capacity is only one part of the decision',
        paragraphs: [
          'A 3kW or 5kW label describes a system capacity, not a guaranteed monthly output or bill reduction. Actual performance depends on equipment, sunlight, orientation, shade, weather and system operation.',
          'The right choice should be based on the property and consumption pattern, not simply on a neighbour’s system size.',
        ],
      },
      {
        heading: 'Compare the same details in both proposals',
        paragraphs: [
          'Ask for the number and type of panels, inverter specifications, usable roof area, electrical connection requirements, approvals, warranty terms and itemized costs. Confirm whether batteries are included or whether the proposal is grid-connected.',
          'Ask the installer to state the assumptions behind any production or savings estimate and explain what can change after a site survey.',
        ],
      },
      {
        heading: 'Use a local site assessment',
        paragraphs: [
          'Roof access, shade, building rules and local utility requirements can affect which capacity is feasible. A qualified partner should assess these before recommending a final system.',
          'AURZIVO coordinates residential solar enquiries with an installation partner in Pune and PCMC. No system size or financial outcome is guaranteed before assessment.',
        ],
      },
    ],
  },
  {
    slug: 'on-grid-vs-off-grid-solar',
    title: 'On-Grid vs Off-Grid Solar: Key Differences',
    category: 'Solar Planning',
    excerpt: 'Understand how grid connection and batteries affect system operation, then confirm the right configuration for your site.',
    description: 'A plain-language comparison of on-grid, off-grid and hybrid solar systems, including grid outages and battery requirements.',
    ctaPath: '/energy#solar-enquiry',
    ctaLabel: 'Start a solar enquiry',
    checklistTitle: 'Clarify the operating mode you need',
    checklist: ['Ask whether the design is grid-connected, off-grid or hybrid.', 'If backup matters, identify which loads need power and for how long.', 'Confirm inverter, storage, safety and utility requirements with the authorized installer.'],
    faqs: [
      ['Does an ordinary on-grid solar system work during a grid outage?', 'A standard grid-tied inverter generally shuts down during an outage for safety. Confirm the exact approved design and backup capability with the installer.'],
      ['Do off-grid systems need batteries?', 'Off-grid designs generally need storage or another way to balance supply and demand. The required setup depends on loads, autonomy and system design.'],
      ['Is a hybrid system automatically suitable for every property?', 'No. Equipment compatibility, backup needs, costs, site conditions and local approvals all need to be assessed.'],
    ],
    relatedSlugs: ['choose-solar-system-capacity', 'solar-installation-process-maharashtra'],
    references: [insightReferences.doeSolar, insightReferences.msedcl],
    sections: [
      {
        heading: 'On-grid systems work with the utility connection',
        paragraphs: [
          'An on-grid system is connected to the electricity network. Its design, export arrangements and metering depend on local technical and utility requirements.',
          'A conventional grid-tied inverter generally stops supplying power during a grid outage for safety. Do not assume an on-grid system provides backup unless the approved design includes suitable equipment and operation.',
        ],
      },
      {
        heading: 'Off-grid and hybrid systems have different trade-offs',
        paragraphs: [
          'An off-grid system is designed to operate without a utility connection and typically needs battery storage sized around loads and autonomy requirements. Battery capacity, replacement and maintenance should be included in the discussion.',
          'A hybrid system combines a grid connection with storage or backup features, depending on its design. Equipment compatibility and local approvals need to be checked.',
        ],
      },
      {
        heading: 'Choose based on the property and priorities',
        paragraphs: [
          'List your typical loads, outage needs, available roof space and connection details. Ask an authorized installer to explain operating modes, safety features, approvals and lifecycle costs for each option.',
          'AURZIVO coordinates solar enquiries with an installation partner in Pune and PCMC; the partner confirms which configurations are suitable.',
        ],
      },
    ],
  },
  {
    slug: 'solar-installation-process-maharashtra',
    title: 'Solar Enquiry and Installation Process in Maharashtra',
    category: 'Solar in Pune & PCMC',
    excerpt: 'A typical enquiry moves through site review, proposal and approvals, with the exact steps confirmed by the authorized installer.',
    description: 'Understand common stages in a Maharashtra rooftop solar enquiry, from site assessment and proposal to approvals and handover.',
    ctaPath: '/energy#solar-enquiry',
    ctaLabel: 'Start a solar enquiry',
    checklistTitle: 'Ask who owns each project step',
    checklist: ['Confirm what information is needed for an initial enquiry and site visit.', 'Get written responsibility for design, permissions, utility coordination and commissioning.', 'Keep the approved scope, warranties, handover documents and support contacts together.'],
    faqs: [
      ['What should I prepare before a solar site assessment?', 'Recent bills, property type, access details and the main goal help start the discussion. The installer will confirm any additional site-specific information.'],
      ['Who confirms utility and approval steps in Maharashtra?', 'The authorized installer should explain the current process for the property and relevant distribution utility. Check official sources when rules or scheme conditions are involved.'],
      ['How long does rooftop solar installation take?', 'There is no reliable universal timeline. Site conditions, approvals, equipment and partner availability affect the schedule; request a written, project-specific timeline.'],
    ],
    relatedSlugs: ['rooftop-solar-benefits-pune', 'solar-subsidy-eligibility-guide'],
    references: [insightReferences.solarPortal, insightReferences.msedcl, insightReferences.mnreSolar],
    sections: [
      {
        heading: 'Prepare details for an initial enquiry',
        paragraphs: [
          'Recent electricity bills, the property type, approximate roof access and your main goals help an installer understand the enquiry. For a business site, include operating hours and major electrical loads if available.',
          'AURZIVO can collect these details and coordinate an introduction to an installation partner for Pune and PCMC enquiries.',
        ],
      },
      {
        heading: 'Expect a site assessment and written proposal',
        paragraphs: [
          'The authorized partner should inspect the site, review electrical and roof conditions, and explain the proposed system, equipment, costs and assumptions. Ask which tasks are included and who is responsible for permissions and utility coordination.',
          'Do not treat an initial estimate as a final quote. Design, pricing and eligibility depend on site conditions and applicable requirements.',
        ],
      },
      {
        heading: 'Confirm approvals and handover details',
        paragraphs: [
          'Grid-connected projects may involve utility processes, metering or other approvals. The exact process depends on current rules, the utility and the property, so confirm the steps with the authorized installer and relevant official source.',
          'Before proceeding, review the written scope, warranties, commissioning records and support contact. AURZIVO coordinates enquiries but does not install systems or guarantee approval timelines.',
        ],
      },
    ],
  },
  {
    slug: 'solar-subsidy-eligibility-guide',
    title: 'Solar Subsidy Eligibility: What to Verify',
    category: 'Solar Guidance',
    excerpt: 'Scheme rules can change. Confirm current eligibility, approved vendors and documentation through official sources before making a decision.',
    description: 'A cautious guide to checking current rooftop solar subsidy eligibility, official scheme rules, approved vendors and documentation.',
    ctaPath: '/energy#solar-enquiry',
    ctaLabel: 'Ask about solar coordination',
    checklistTitle: 'Verify scheme details before relying on an estimate',
    checklist: ['Start from the current official national or state scheme source.', 'Check the applicant, property, equipment, vendor and application conditions that apply now.', 'Ask the authorized installer to separate quoted project cost from any conditional subsidy.'],
    faqs: [
      ['Does every rooftop solar customer qualify for a subsidy?', 'No. Eligibility depends on the current programme and its requirements. Check the official portal and get confirmation for the specific applicant and system.'],
      ['Can a subsidy amount or payment date be guaranteed?', 'Do not assume so. Scheme rules, approvals and processing are controlled by the relevant authorities; confirm current conditions and avoid relying on an informal estimate.'],
      ['Who can confirm which vendor or system is eligible?', 'Check the official scheme portal and ask the authorized installer to identify current approved-vendor and equipment requirements for the specific application.'],
    ],
    relatedSlugs: ['solar-installation-process-maharashtra', 'choose-solar-system-capacity'],
    references: [insightReferences.solarPortal, insightReferences.mnreSolar, insightReferences.msedcl],
    sections: [
      {
        heading: 'Eligibility depends on the current scheme',
        paragraphs: [
          'Subsidy availability and eligibility can depend on the current government programme, consumer category, system configuration, location, vendor requirements and application timing. Rules can be updated, so older articles or forwarded messages may be out of date.',
          'Do not assume that a particular system size, property or customer automatically qualifies. Ask the authorized installer to identify the applicable current scheme and its written conditions.',
        ],
      },
      {
        heading: 'Verify information with official sources',
        paragraphs: [
          'Check the current central or state scheme portal and the relevant electricity distribution company for eligibility, application steps, approved vendor requirements and required documents. Keep copies of official confirmations and submitted records.',
          'Ask whether the quoted price includes any expected subsidy or whether support is paid separately after required approvals. Get the answer in writing and do not rely on guaranteed subsidy claims.',
        ],
      },
      {
        heading: 'Treat estimates and timelines carefully',
        paragraphs: [
          'Eligibility, processing and payment timelines are determined by the applicable programme and authorities. AURZIVO does not determine eligibility or promise a subsidy amount or approval.',
          'AURZIVO coordinates solar enquiries with an installation partner in Pune and PCMC. The partner should confirm the current process for the specific site and customer.',
        ],
      },
    ],
  },
];
