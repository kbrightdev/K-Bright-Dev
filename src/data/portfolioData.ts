import { SITE_IDENTITY } from '../config/siteConfig';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  placeholderNote: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  slugPath: string;
  summary: string;
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  path: string;
  title: string;
  clientPlaceholder: string;
  category: string;
  year: string;
  stack: string[];
  summary: string;
  architectureNotes: string;
  resultPlaceholder: string;
  image: string;
  imageAlt: string;
  liveUrlPlaceholder: string;
  deliverables: string[];
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  kBrightDev: string;
  agency: string;
  template: string;
}

export interface PricingPackage {
  id: string;
  tierNumber: string;
  name: string;
  tagline: string;
  pricePlaceholder: string;
  timelinePlaceholder: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  durationPlaceholder: string;
  description: string;
  output: string;
}

export interface TestimonialItem {
  id: string;
  quotePlaceholder: string;
  clientNamePlaceholder: string;
  roleCompanyPlaceholder: string;
  projectType: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: SITE_IDENTITY.brandWordmark,
  titleName: SITE_IDENTITY.brandName,
  owner: SITE_IDENTITY.developerName,
  role: SITE_IDENTITY.jobTitle,
  baseCountry: SITE_IDENTITY.baseCountry,
  locationLine: 'Based in Nigeria, working with clients worldwide.',
  emailPlaceholder: 'hello@kbrightdev.com',
  portraitImage: SITE_IDENTITY.portraitImagePath,
  portraitAlt:
    'Portrait of Pelumi, independent website developer at K Bright Dev based in Nigeria',
  logoPath: SITE_IDENTITY.logoPath,
};

export const NAV_LINKS = [
  { label: 'About', href: '#about', routePath: '/about/' },
  { label: 'Services', href: '#services', routePath: '/services/shopify-development/' },
  { label: 'Projects', href: '#projects', routePath: '/projects/' },
  { label: 'Pricing', href: '#pricing', routePath: '/#pricing' },
  { label: 'FAQ', href: '#faq', routePath: '/#faq' },
];

/**
 * Edit these statistics with verified figures before publishing.
 */
export const ACHIEVEMENT_STATS: StatItem[] = [
  {
    id: 'projects-shipped',
    value: '[XX]+',
    label: 'Websites & Online Stores Delivered',
    placeholderNote: 'Placeholder metric',
  },
  {
    id: 'experience-years',
    value: '[X]+ Yrs',
    label: 'Independent Development Experience',
    placeholderNote: 'Placeholder metric',
  },
  {
    id: 'client-satisfaction',
    value: '[XX]%',
    label: 'Client Retention & Repeat Builds',
    placeholderNote: 'Placeholder metric',
  },
  {
    id: 'response-window',
    value: '< 24h',
    label: 'Direct Communication Turnaround',
    placeholderNote: 'Standard workflow SLA',
  },
];

export const ABOUT_CONTENT = {
  headline:
    'An independent website developer based in Nigeria, partnering with businesses worldwide.',
  paragraphs: [
    'K Bright Dev is the personal brand of Pelumi, an independent website developer and freelancer based in Nigeria, working with businesses, startups, and growing brands worldwide.',
    'Rather than operating as an agency or passing work down contractor tiers, I handle technical planning, Shopify, WordPress, Squarespace, and custom web development directly—so every site launches clean, fast, and easy to manage.',
  ],
  principles: [
    {
      label: 'Developer & Practice',
      value: 'Pelumi · Independent Website Developer (Not an Agency)',
    },
    {
      label: 'Location & Reach',
      value: 'Based in Nigeria · Serving International Clients Worldwide',
    },
    {
      label: 'Platforms & Stack',
      value: 'Shopify · WordPress · Squarespace · React · TypeScript',
    },
    {
      label: 'Code & Store Ownership',
      value: '100% direct account, domain, and repository handover',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Shopify Website Development',
    slugPath: '/services/shopify-development/',
    summary:
      'Freelance Shopify development for product brands and retailers—covering store setup, custom Online Store 2.0 sections, product merchandising, and conversion-ready checkout flows.',
    deliverables: [
      'Custom Shopify storefront & theme customization',
      'Mobile-first product, collection & cart architecture',
      'Payment, shipping & storefront speed optimization',
    ],
  },
  {
    number: '02',
    title: 'WordPress Website Development',
    slugPath: '/services/wordpress-development/',
    summary:
      'Lightweight, maintainable WordPress business websites and WooCommerce storefronts engineered for clean editorial control without bloated page-builder plugins.',
    deliverables: [
      'Custom responsive WordPress & block layouts',
      'WooCommerce setup & lead-capture integrations',
      'Technical SEO baseline & Core Web Vitals tuning',
    ],
  },
  {
    number: '03',
    title: 'Squarespace Website Development',
    slugPath: '/services/squarespace-development/',
    summary:
      'Tailored Squarespace websites elevated with custom CSS, sharper typographic hierarchy, booking integrations, and disciplined mobile responsiveness.',
    deliverables: [
      'Custom-styled Fluid Engine page layouts',
      'Targeted CSS refinements & brand consistency',
      'Scheduling, forms & on-page SEO setup',
    ],
  },
  {
    number: '04',
    title: 'E-commerce, Custom Builds & Optimization',
    slugPath: '/services/ecommerce-development/',
    summary:
      'Custom React and TypeScript web applications, bespoke website functionality, high-converting landing pages, and speed/Core Web Vitals optimization.',
    deliverables: [
      'E-commerce & custom interactive web functionality',
      'Conversion-focused landing pages & audits',
      'Accessibility, semantic HTML & performance passes',
    ],
  },
];

/**
 * Replace placeholder client names, URLs, and results with verified live projects.
 */
export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'treasury-saas',
    slug: 'treasury-cash-flow-web-platform',
    path: '/projects/treasury-cash-flow-web-platform/',
    title: 'Treasury & Cash-Flow Web Platform',
    clientPlaceholder: '[Client Placeholder — FinTech SaaS]',
    category: 'Custom Web Application',
    year: '[202X]',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Data Visualization'],
    summary:
      'A dark-themed financial operations interface engineered to present multi-account cash positions, risk scoring, and transaction feeds without visual clutter.',
    architectureNotes:
      'Built with modular React and TypeScript components, tabular numerals for financial alignment, and WCAG AA dark-surface contrast tokens.',
    resultPlaceholder: '[Client Result Placeholder — Add verified performance or adoption metric]',
    image: '/images/treasury-cash-flow-web-application-k-bright-dev.jpg',
    imageAlt:
      'Treasury and cash-flow SaaS web platform UI screenshot developed by Pelumi at K Bright Dev',
    liveUrlPlaceholder: '/projects/treasury-cash-flow-web-platform/',
    deliverables: [
      'Component system & responsive data grid',
      'Interactive chart views & account filtering',
      'Accessible dark-surface contrast tokens',
    ],
  },
  {
    id: 'audio-storefront',
    slug: 'reference-audio-hardware-storefront',
    path: '/projects/reference-audio-hardware-storefront/',
    title: 'Reference Audio Hardware Storefront',
    clientPlaceholder: '[Client Placeholder — Direct-to-Consumer Brand]',
    category: 'E-commerce & Shopify Architecture',
    year: '[202X]',
    stack: ['Shopify / Custom Storefront', 'React', 'TypeScript'],
    summary:
      'An editorial e-commerce storefront structured around sharp typographic hierarchy, high-contrast studio hardware photography, and streamlined cart actions.',
    architectureNotes:
      'Designed around clear product discovery, variant selection clarity, fast media loading, and friction-free mobile checkout usability.',
    resultPlaceholder: '[Client Result Placeholder — Add verified conversion or speed metric]',
    image: '/images/ecommerce-audio-storefront-shopify-architecture-k-bright-dev.jpg',
    imageAlt:
      'Minimalist audio hardware e-commerce storefront screenshot designed and built by K Bright Dev',
    liveUrlPlaceholder: '/projects/reference-audio-hardware-storefront/',
    deliverables: [
      'Architectural grid & product detail layout',
      'Instant variant & cart drawer interactions',
      'Mobile-first checkout usability pass',
    ],
  },
  {
    id: 'architecture-consultancy',
    slug: 'architecture-engineering-firm-website',
    path: '/projects/architecture-engineering-firm-website/',
    title: 'Architecture & Engineering Firm Website',
    clientPlaceholder: '[Client Placeholder — Consultancy Practice]',
    category: 'Business & WordPress Architecture',
    year: '[202X]',
    stack: ['WordPress / TypeScript', 'Responsive CSS Grid', 'Technical SEO'],
    summary:
      'A structured multi-page corporate showcase combining split editorial hero framing with a filterable global project archive index.',
    architectureNotes:
      'Structured with semantic HTML landmarks, clean heading hierarchy, descriptive image alt metadata, and easy editorial project publishing.',
    resultPlaceholder: '[Client Result Placeholder — Add verified lead or traffic outcome]',
    image: '/images/architecture-consultancy-website-k-bright-dev.jpg',
    imageAlt:
      'Architecture and engineering firm business website screenshot created by Pelumi at K Bright Dev',
    liveUrlPlaceholder: '/projects/architecture-engineering-firm-website/',
    deliverables: [
      'Split editorial landing & case study templates',
      'Filterable project archive index',
      'WCAG AA typography & semantic structure',
    ],
  },
  {
    id: 'workspace-booking',
    slug: 'studio-workspace-booking-portal',
    path: '/projects/studio-workspace-booking-portal/',
    title: 'Studio & Workspace Booking Portal',
    clientPlaceholder: '[Client Placeholder — Hospitality & Spaces]',
    category: 'Booking Web App & Custom Functionality',
    year: '[202X]',
    stack: ['React', 'TypeScript', 'Calendar Scheduling UI'],
    summary:
      'An interactive scheduling web application enabling users to filter studio locations, compare hourly availability slots, and confirm reservations.',
    architectureNotes:
      'Engineered with accessible keyboard controls, live pricing calculation summaries, and responsive sidebar filter drawers across mobile and desktop.',
    resultPlaceholder: '[Client Result Placeholder — Add verified booking completion metric]',
    image: '/images/studio-workspace-booking-web-app-k-bright-dev.jpg',
    imageAlt:
      'Studio and workspace booking calendar portal UI screenshot engineered by K Bright Dev',
    liveUrlPlaceholder: '/projects/studio-workspace-booking-portal/',
    deliverables: [
      'Interactive weekly slot & date picker',
      'Live booking summary & pricing calculation',
      'Responsive sidebar filter controls',
    ],
  },
];

export const WHY_WORK_WITH_ME: AdvantageItem[] = [
  {
    id: 'direct-access',
    title: 'Direct Developer Collaboration',
    description:
      'You work directly with Pelumi from initial discovery through deployment—no agency account managers diluting technical decisions.',
  },
  {
    id: 'platform-flexibility',
    title: 'Right Platform for Your Goals',
    description:
      'Whether your project belongs on Shopify, WordPress, Squarespace, or custom React, architecture choices follow your business needs.',
  },
  {
    id: 'performance-first',
    title: 'Built for Speed & Technical SEO',
    description:
      'Semantic HTML, clean URLs, descriptive alt text, Core Web Vitals optimization, and responsive QA are standard across every build.',
  },
  {
    id: 'transparent-scope',
    title: 'Clear Milestones & Handover',
    description:
      'Fixed deliverables, regular staging previews, and documented handover mean full ownership and zero surprises at launch.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Who builds your site',
    kBrightDev: 'Pelumi directly, end to end',
    agency: 'Delegated to junior contractors',
    template: 'DIY or rigid theme setup',
  },
  {
    criterion: 'Platform & code quality',
    kBrightDev: 'Clean Shopify, WordPress, Squarespace or React',
    agency: 'Often mixed legacy stack',
    template: 'Heavy plugins & unused CSS',
  },
  {
    criterion: 'Communication speed',
    kBrightDev: 'Direct async & weekly staging links',
    agency: 'Multi-layer account handoffs',
    template: 'No dedicated support',
  },
  {
    criterion: 'Ownership at launch',
    kBrightDev: 'Full repository & account transfer',
    agency: 'Often locked to agency retainer',
    template: 'Platform-dependent lock-in',
  },
];

/**
 * Easily edit pricing packages, placeholder rates, timelines, and deliverables here.
 */
export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter-landing',
    tierNumber: '01',
    name: 'Launch Landing Page',
    tagline: 'Focused single-page site for product launches, campaigns, or solo founders.',
    pricePlaceholder: '$[Starter Rate]',
    timelinePlaceholder: 'Est. [X–X] Weeks (Placeholder)',
    features: [
      'Custom responsive single-page build',
      'Mobile, tablet & desktop QA',
      'Validated lead capture / contact form',
      'On-page SEO & social meta setup',
      'Deployment & full handover',
    ],
    ctaLabel: 'Select Launch Package',
  },
  {
    id: 'business-website',
    tierNumber: '02',
    name: 'Full Business Website',
    tagline: 'Multi-page WordPress, Squarespace, or custom company site built to convert.',
    pricePlaceholder: '$[Growth Rate]',
    timelinePlaceholder: 'Est. [X–X] Weeks (Placeholder)',
    featured: true,
    features: [
      'Up to [X] custom-built pages',
      'WordPress, Squarespace, or modular CMS',
      'Services, portfolio & FAQ architecture',
      'Core Web Vitals & technical SEO pass',
      'Post-launch support window ([X] days)',
    ],
    ctaLabel: 'Select Business Package',
  },
  {
    id: 'custom-webapp',
    tierNumber: '03',
    name: 'Shopify / E-commerce & Custom Apps',
    tagline: 'Online stores on Shopify or WooCommerce, plus custom React web functionality.',
    pricePlaceholder: '$[Custom Rate]',
    timelinePlaceholder: 'Est. [X–X] Weeks (Placeholder)',
    features: [
      'Shopify, WooCommerce, or React architecture',
      'Product catalog, cart & payment setup',
      'Custom interactive functionality & APIs',
      'Validated forms & checkout UX QA',
      'Technical documentation & training',
    ],
    ctaLabel: 'Select E-commerce / App',
  },
  {
    id: 'retainer-care',
    tierNumber: '04',
    name: 'Optimization & Monthly Care',
    tagline: 'Ongoing development capacity for speed optimization, updates, and new pages.',
    pricePlaceholder: '$[Monthly Rate]',
    timelinePlaceholder: 'Monthly Retainer (Placeholder)',
    features: [
      'Dedicated monthly engineering hours ([XX]h)',
      'Core Web Vitals & SEO improvements',
      'Theme, plugin & dependency maintenance',
      'Priority turnaround & staging previews',
      'Flexible pause or cancel anytime',
    ],
    ctaLabel: 'Select Monthly Care',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Technical Scope',
    durationPlaceholder: 'Phase 1 · [X Days Placeholder]',
    description:
      'We define your business goals, target audience, platform fit (Shopify, WordPress, Squarespace, or custom), and integrations before building.',
    output: 'Written scope & milestone schedule',
  },
  {
    step: '02',
    title: 'Structure & Visual Direction',
    durationPlaceholder: 'Phase 2 · [X Days Placeholder]',
    description:
      'Page hierarchy, SEO structure, and responsive layouts are mapped so every section guides visitors toward clear enquiry or purchase actions.',
    output: 'Interactive layout preview',
  },
  {
    step: '03',
    title: 'Engineering & Staging Build',
    durationPlaceholder: 'Phase 3 · [X Weeks Placeholder]',
    description:
      'Full front-end, CMS, or storefront implementation with live staging URLs shared along the way for transparent feedback.',
    output: 'Live staging link for review',
  },
  {
    step: '04',
    title: 'QA, Launch & Handover',
    durationPlaceholder: 'Phase 4 · [X Days Placeholder]',
    description:
      'Cross-device testing, metadata & sitemap verification, DNS deployment, and complete account or repository handover.',
    output: 'Production site & full ownership',
  },
];

/**
 * Replace these placeholder cards with verified client testimonials.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    quotePlaceholder:
      '[Placeholder Testimonial — Replace with verified client feedback describing the initial challenge, working directly with Pelumi, and the measurable improvement after launch.]',
    clientNamePlaceholder: '[Client Name — Placeholder]',
    roleCompanyPlaceholder: '[Role, Company Name — Placeholder]',
    projectType: 'Custom Business Website',
  },
  {
    id: 'testimonial-2',
    quotePlaceholder:
      '[Placeholder Testimonial — Replace with verified client quote highlighting code quality, communication clarity, and timely milestone delivery from K Bright Dev.]',
    clientNamePlaceholder: '[Client Name — Placeholder]',
    roleCompanyPlaceholder: '[Founder, Studio — Placeholder]',
    projectType: 'Shopify Storefront Build',
  },
  {
    id: 'testimonial-3',
    quotePlaceholder:
      '[Placeholder Testimonial — Replace with verified client endorsement covering site speed, responsiveness across mobile devices, and post-launch support.]',
    clientNamePlaceholder: '[Client Name — Placeholder]',
    roleCompanyPlaceholder: '[Director, Brand — Placeholder]',
    projectType: 'WordPress Website Redesign',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-who',
    question: 'Who is behind K Bright Dev and where are you based?',
    answer:
      'K Bright Dev is the personal portfolio and independent practice of Pelumi, an individual website developer based in Nigeria. I work directly with businesses, startups, and growing brands worldwide—not as an agency.',
  },
  {
    id: 'faq-platforms',
    question: 'Which website platforms and technologies do you specialize in?',
    answer:
      'I specialize in Shopify website development, WordPress website development, Squarespace development, e-commerce storefronts, custom React and TypeScript functionality, and website speed optimization and landing pages.',
  },
  {
    id: 'faq-international',
    question: 'Do you work with international clients outside Nigeria?',
    answer:
      'Yes. While based in Nigeria, I collaborate remotely with clients worldwide across different time zones using clear async updates, live staging links, and scheduled discovery calls.',
  },
  {
    id: 'faq-editable',
    question: 'Will I be able to update text, pricing, and products after launch?',
    answer:
      'Yes. Whether built on Shopify, WordPress, Squarespace, or a custom codebase, every site is structured cleanly so you can update content, pricing, and projects easily without breaking layouts.',
  },
  {
    id: 'faq-ownership',
    question: 'Do I own the source code, store account, and domain once the site launches?',
    answer:
      'Yes, 100%. Upon final sign-off, you receive complete ownership of your Shopify/WordPress/Squarespace accounts or Git repository and deployed website with zero lock-in.',
  },
  {
    id: 'faq-enquiry',
    question: 'How can potential clients start a website project or request a quote?',
    answer:
      'You can submit your project goals, preferred platform or package, and timeline directly through the contact form on this website or via the dedicated Contact page. Pelumi reviews every enquiry personally.',
  },
];
