import { SITE_IDENTITY } from '../config/siteConfig';
import tiendadeportivanyImg from '../assets/images/tiendadeportivany_teamhub_shopify_1796567715658.jpg';
import luxuryNailsImg from '../assets/images/luxury_nails_lashes_shopify_1796567714319.jpg';
import dopeBeyondImg from '../assets/images/dope_beyond_streetwear_shopify_1796567715540.jpg';
import adanolaImg from '../assets/images/adanola_activewear_shopify_1796567715761.jpg';
import trueBotanicalsImg from '../assets/images/true_botanicals_skincare_shopify_1796567714631.jpg';
import leaflyMatchaImg from '../assets/images/leafly_matcha_dtc_shopify_1796567716910.jpg';

export type CaseStudyFilterCategory =
  | 'ALL'
  | 'CUSTOM LIQUID & SPORTS'
  | 'BEAUTY & SKINCARE'
  | 'FASHION & STREETWEAR';

export interface StatItem {
  id: string;
  countFrom: number;
  countTo: number;
  countSuffix: string;
  value: string;
  label: string;
  placeholderNote: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  timeline: string;
  slugPath: string;
  summary: string;
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  path: string;
  shortLabel: string;
  title: string;
  clientPlaceholder: string;
  category: string;
  marqueeCategory: string;
  filterCategory: Exclude<CaseStudyFilterCategory, 'ALL'>;
  year: string;
  stack: string[];
  summary: string;
  modalOverview: string;
  architectureNotes: string;
  resultPlaceholder: string;
  metrics: string[];
  image: string;
  imageAlt: string;
  videoUrl?: string;
  liveUrlPlaceholder: string;
  deliverables: string[];
}

export interface TrackRecordItem {
  id: string;
  value: string;
  title: string;
  description: string;
}

export interface GlobalReachRegion {
  region: string;
  detail: string;
}

export interface StrategicImpactItem {
  id: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  kBright: string;
  agency: string;
  template: string;
}

export interface PricingPackage {
  id: string;
  tierLabel: string;
  name: string;
  tagline: string;
  pricePlaceholder: string;
  timelinePlaceholder: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  id: string;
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
  city: SITE_IDENTITY.city,
  state: SITE_IDENTITY.state,
  baseCountry: SITE_IDENTITY.baseCountry,
  location: SITE_IDENTITY.location,
  locationLine: 'Akure, Ondo State, Nigeria (Serving clients worldwide remotely)',
  emailPlaceholder: SITE_IDENTITY.email,
  whatsappDisplay: SITE_IDENTITY.whatsappDisplay,
  whatsappUrl: SITE_IDENTITY.whatsappUrl,
  behanceUrl: SITE_IDENTITY.behanceUrl,
  linkedinUrl: SITE_IDENTITY.linkedinUrl,
  portraitImage: SITE_IDENTITY.portraitImagePath,
  portraitAlt:
    'Pelumi Babalola — Shopify Store Designer and CRO Developer at K Bright in Akure, Ondo State, Nigeria',
  logoPath: SITE_IDENTITY.logoPath,
};

export const NAV_LINKS = [
  { label: 'About', href: '#about', routePath: '/about/' },
  { label: 'Services', href: '#services', routePath: '/services/shopify-development/' },
  { label: 'Case Studies', href: '#projects', routePath: '/projects/' },
  { label: 'Pricing', href: '#pricing', routePath: '/#pricing' },
  { label: 'FAQ', href: '#faq', routePath: '/#faq' },
];

export const HERO_METRICS = [
  { value: '5+ Years', label: 'Experience' },
  { value: '100+', label: 'Shopify Stores Launched' },
  { value: '100%', label: 'Client Satisfaction' },
];

export const ACHIEVEMENT_STATS: StatItem[] = [
  {
    id: 'shopify-stores-launched',
    countFrom: 25,
    countTo: 100,
    countSuffix: '+',
    value: '100+',
    label: 'Shopify Stores Launched',
    placeholderNote: 'Shopify OS 2.0 & Custom Liquid',
  },
  {
    id: 'experience-years',
    countFrom: 1,
    countTo: 5,
    countSuffix: '+ Yrs',
    value: '5+ Yrs',
    label: 'E-Commerce Experience',
    placeholderNote: 'Conversion & storefront engineering',
  },
  {
    id: 'pagespeed-score',
    countFrom: 50,
    countTo: 90,
    countSuffix: '+',
    value: '90+',
    label: 'PageSpeed Score Target',
    placeholderNote: 'Core Web Vitals & zero app bloat',
  },
  {
    id: 'client-satisfaction',
    countFrom: 50,
    countTo: 100,
    countSuffix: '%',
    value: '100%',
    label: 'Client Satisfaction Rate',
    placeholderNote: 'International remote delivery',
  },
];

export const ABOUT_CONTENT = {
  headline:
    'Designing conversion-focused Shopify OS 2.0 stores that turn traffic into revenue.',
  paragraphs: [
    'Hi, I’m Pelumi Babalola—founder of K Bright, a dedicated Shopify store designer & CRO developer based in Akure, Nigeria, partnering with ambitious brands worldwide. Over the past five years, I’ve designed, engineered, and optimized 100+ e-commerce storefronts across beauty, fashion, activewear, wellness, and custom team-sport niches.',
    'Rather than relying on cluttered templates, I craft custom Shopify OS 2.0 architectures and tailored Liquid functionality built around mobile conversion, fast load speeds, and effortless store management.',
  ],
  skills: [
    'Shopify OS 2.0',
    'Custom Liquid',
    'Conversion Optimization (CRO)',
    'Speed Optimization',
    'Dropshipping Setup',
    'On-Page Shopify SEO',
  ],
  principles: [
    {
      label: 'Founder & Practice',
      value: 'Pelumi Babalola · Founder at K Bright (Independent Shopify Specialist)',
    },
    {
      label: 'Location & Global Delivery',
      value: 'Akure, Ondo State, Nigeria · Serving Clients Worldwide Remotely',
    },
    {
      label: 'Core Shopify Stack',
      value: 'Shopify OS 2.0 · Custom Liquid · CRO · Speed & On-Page SEO',
    },
    {
      label: 'Store Ownership',
      value: '100% direct Shopify account, theme code, and domain ownership',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-shopify-store-design',
    title: 'Full Shopify Store Design',
    timeline: '2–3 Weeks',
    slugPath: '/services/shopify-development/',
    summary:
      'Complete OS 2.0 Shopify store launches engineered from the ground up with cohesive brand styling, conversion-focused merchandising, and zero-bloat Liquid code.',
    deliverables: [
      'Complete OS 2.0 theme design & section customization',
      'Mobile-first product, collection & slide-out cart UX',
      'Payment gateways, shipping zones & SEO foundation',
    ],
  },
  {
    id: 'shopify-redesign-cro',
    title: 'Shopify Redesign & CRO Upgrade',
    timeline: '1–2 Weeks',
    slugPath: '/services/shopify-cro-redesign/',
    summary:
      'Turn slow, generic themes into sharp, high-trust storefronts designed around frictionless buyer journeys, cleaner product discovery, and higher average order value.',
    deliverables: [
      'Conversion funnel audit & product page hierarchy',
      'Native Liquid cart upsells & bundle modules',
      'Responsive mobile layout & visual brand overhaul',
    ],
  },
  {
    id: 'custom-liquid-portals',
    title: 'Custom Liquid & Private Portals',
    timeline: '2–3 Weeks',
    slugPath: '/services/custom-liquid-portals/',
    summary:
      'Bespoke Liquid engineering for code-gated team portals, member-only drops, dynamic product bundles, and custom metafield storefronts beyond standard themes.',
    deliverables: [
      'Code-gated private team hubs & multi-collection access',
      'Custom metafields, sizing guides & bundle selectors',
      'Clean modular Liquid controllable inside Theme Editor',
    ],
  },
  {
    id: 'shopify-speed-seo',
    title: 'Shopify Speed & On-Page SEO',
    timeline: '3–5 Days',
    slugPath: '/services/shopify-speed-seo/',
    summary:
      'Eliminate third-party app bloat, hit 90+ PageSpeed benchmarks, and configure clean semantic headings, JSON-LD rich snippets, and descriptive product SEO.',
    deliverables: [
      'App bloat removal & Liquid render optimization',
      '90+ PageSpeed & Core Web Vitals performance pass',
      'Semantic H1/H2 hierarchy, schema & alt text setup',
    ],
  },
];

export const CASE_STUDY_FILTERS: CaseStudyFilterCategory[] = [
  'ALL',
  'CUSTOM LIQUID & SPORTS',
  'BEAUTY & SKINCARE',
  'FASHION & STREETWEAR',
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'tiendadeportivany-teamhub',
    slug: 'tiendadeportivany-custom-teamhub',
    path: '/projects/tiendadeportivany-custom-teamhub/',
    shortLabel: 'TeamHub',
    title: 'TIENDADEPORTIVANY (Custom TeamHub)',
    clientPlaceholder: 'Sports & Custom Teamwear',
    category: 'SHOPIFY • CUSTOM LIQUID PORTAL',
    marqueeCategory: 'CUSTOM SPORTSWEAR & B2B PORTAL',
    filterCategory: 'CUSTOM LIQUID & SPORTS',
    year: '2025',
    stack: ['Shopify OS 2.0', 'Custom Liquid', 'CRO'],
    summary:
      'Custom Liquid code-gated private portal with multi-team jersey collections, sizing guides, and lightning-fast checkout flow.',
    modalOverview:
      'Custom team jersey storefront featuring a private, access-code-protected TeamHub where verified sports teams browse exclusive uniforms, bulk pricing, and custom layouts on mobile.',
    architectureNotes:
      'Engineered an invite-code TeamHub access gate directly inside Shopify Liquid so verified clubs browse dedicated jersey rosters, interactive sizing matrices, and streamlined bulk/single checkout flows without third-party portal apps.',
    resultPlaceholder: 'Private Code-Gated Portal · Mobile Bulk Ordering · 97/100 Page Speed Score',
    metrics: ['Private Code-Gated Portal', 'Mobile Bulk Ordering', '97/100 Page Speed Score'],
    image: tiendadeportivanyImg,
    imageAlt:
      'TIENDADEPORTIVANY custom Liquid TeamHub Shopify sports storefront built by Pelumi Babalola at K Bright',
    liveUrlPlaceholder: '/projects/tiendadeportivany-custom-teamhub/',
    deliverables: [
      'Private code-gated TeamHub login & collection routing',
      'Multi-team jersey grid with interactive sizing guide drawer',
      'Sub-second Liquid render & express mobile checkout flow',
    ],
  },
  {
    id: 'luxury-nails-lashes-storefront',
    slug: 'luxury-nails-lashes-storefront',
    path: '/projects/luxury-nails-lashes-storefront/',
    shortLabel: 'Nails & Lashes',
    title: 'Luxury Nails & Lashes Storefront',
    clientPlaceholder: 'Luxury Beauty Brand',
    category: 'SHOPIFY • BEAUTY & COSMETICS',
    marqueeCategory: 'BEAUTY & COSMETICS',
    filterCategory: 'BEAUTY & SKINCARE',
    year: '2025',
    stack: ['Shopify OS 2.0', 'Custom Liquid', 'CRO'],
    summary:
      'High-trust luxury beauty brand featuring clean shade variant UX, slide-out cart upsells, and seamless mobile checkout.',
    modalOverview:
      'High-end beauty e-commerce store crafted with bold hero merchandising, clean variant selectors, customer reviews, and streamlined mobile checkout for lash and nail collections.',
    architectureNotes:
      'Crafted an editorial luxury beauty storefront highlighting rose-champagne aesthetic contrast, tactile shade/length variant swatches, and a high-converting slide-out cart drawer with curated lash & adhesive add-ons.',
    resultPlaceholder: '+148% Add-to-Cart Lift · 79% Mobile Sales Share · 96/100 Page Speed Score',
    metrics: ['+148% Add-to-Cart Lift', '79% Mobile Sales Share', '96/100 Page Speed Score'],
    image: luxuryNailsImg,
    imageAlt:
      'Luxury Nails and Lashes Shopify OS 2.0 beauty storefront designed by Pelumi Babalola at K Bright',
    liveUrlPlaceholder: '/projects/luxury-nails-lashes-storefront/',
    deliverables: [
      'Custom editorial beauty brand UI & shade swatch selector',
      'Slide-out cart drawer with one-click complimentary upsells',
      'Mobile-first product galleries & trust badge hierarchy',
    ],
  },
  {
    id: 'dope-beyond-streetwear',
    slug: 'dope-beyond-streetwear',
    path: '/projects/dope-beyond-streetwear/',
    shortLabel: 'Dope Beyond',
    title: 'Dope Beyond',
    clientPlaceholder: 'Luxury Streetwear Label',
    category: 'SHOPIFY • STREETWEAR APPAREL',
    marqueeCategory: 'STREETWEAR & FASHION',
    filterCategory: 'FASHION & STREETWEAR',
    year: '2025',
    stack: ['Shopify OS 2.0', 'Custom Liquid', 'CRO'],
    summary:
      'Bold streetwear theme featuring drop-ready collection grids, crisp lookbook hierarchy, and quick-add mobile merchandising.',
    modalOverview:
      'Editorial streetwear storefront combining bold lookbook storytelling, custom Liquid product grids, and frictionless mobile checkout.',
    architectureNotes:
      'Structured around high-impact editorial drop launches, instant hover lookbook previews, sticky size-picker quick-add pills, and clean collection filtering engineered to handle traffic spikes seamlessly.',
    resultPlaceholder: '+142% Conversion Increase · +$38 Avg Order Value · 98/100 Page Speed Score',
    metrics: ['+142% Conversion Increase', '+$38 Avg Order Value', '98/100 Page Speed Score'],
    image: dopeBeyondImg,
    imageAlt:
      'Dope Beyond bold luxury streetwear Shopify theme built by Pelumi Babalola at K Bright',
    liveUrlPlaceholder: '/projects/dope-beyond-streetwear/',
    deliverables: [
      'Drop-ready streetwear collection & lookbook merchandising',
      'Instant size selector quick-add on collection cards',
      'Mobile thumb-zone navigation & streamlined checkout UX',
    ],
  },
  {
    id: 'adanola-activewear-redesign',
    slug: 'adanola-activewear-redesign',
    path: '/projects/adanola-activewear-redesign/',
    shortLabel: 'Adanola',
    title: 'Adanola',
    clientPlaceholder: 'Contemporary Activewear',
    category: 'SHOPIFY • ACTIVEWEAR CRO',
    marqueeCategory: 'ATHLETIC & ACTIVEWEAR REDESIGN',
    filterCategory: 'FASHION & STREETWEAR',
    year: '2024',
    stack: ['Shopify OS 2.0', 'Custom Liquid', 'CRO'],
    summary:
      'Minimalist activewear redesign with refined swatch UX, dynamic product previews, and high-speed collection filtering.',
    modalOverview:
      'High-velocity activewear redesign built around intuitive navigation, instant size-guide UX, and mobile-first product discovery.',
    architectureNotes:
      'Focused on effortless everyday activewear browsing: crisp fabric & color swatch switching inside collection grids, dynamic second-angle hover previews, and zero-lag metafield category filters.',
    resultPlaceholder: '+165% Mobile Checkout Lift · -34% Bounce Rate · 97/100 Page Speed Score',
    metrics: ['+165% Mobile Checkout Lift', '-34% Bounce Rate', '97/100 Page Speed Score'],
    image: adanolaImg,
    imageAlt:
      'Adanola minimalist activewear Shopify CRO redesign engineered by Pelumi Babalola at K Bright',
    liveUrlPlaceholder: '/projects/adanola-activewear-redesign/',
    deliverables: [
      'Minimalist CRO activewear storefront & spacing system',
      'Live collection swatch switching & fit preview drawers',
      'High-speed mobile collection filtering without page reloads',
    ],
  },
  {
    id: 'true-botanicals-phyto-retinol',
    slug: 'true-botanicals-phyto-retinol',
    path: '/projects/true-botanicals-phyto-retinol/',
    shortLabel: 'True Botanicals',
    title: 'True Botanicals (Phyto-Retinol)',
    clientPlaceholder: 'Clean Skincare DTC',
    category: 'SHOPIFY • SKINCARE LAUNCH',
    marqueeCategory: 'CLEAN SKINCARE & WELLNESS',
    filterCategory: 'BEAUTY & SKINCARE',
    year: '2024',
    stack: ['Shopify OS 2.0', 'Custom Liquid', 'CRO'],
    summary:
      'Clean-beauty launch experience highlighting clinical ingredient benefits, before-and-after storytelling, and subscription retention flows.',
    modalOverview:
      'Luxury clean skincare experience engineered around ingredient education, clinical trust badges, and recurring subscription flows.',
    architectureNotes:
      'Built a conversion-engineered product launch layout pairing clinical efficacy metrics and botanical ingredient transparency with smooth subscribe-and-save toggle UX above the fold.',
    resultPlaceholder: '+210% Subscription Rate · 4.2x Repeat Order Value · 97/100 Page Speed Score',
    metrics: ['+210% Subscription Rate', '4.2x Repeat Order Value', '97/100 Page Speed Score'],
    image: trueBotanicalsImg,
    imageAlt:
      'True Botanicals Phyto-Retinol skincare Shopify launch page crafted by Pelumi Babalola at K Bright',
    liveUrlPlaceholder: '/projects/true-botanicals-phyto-retinol/',
    deliverables: [
      'Hero product launch layout & clinical benefit callouts',
      'Before-and-after editorial sections & trust badges',
      'Subscribe-and-save selector integrated into buy box',
    ],
  },
  {
    id: 'leafly-matcha-dtc',
    slug: 'leafly-matcha-dtc',
    path: '/projects/leafly-matcha-dtc/',
    shortLabel: 'Leafly Matcha',
    title: 'Leafly Matcha',
    clientPlaceholder: 'DTC Wellness Brand',
    category: 'SHOPIFY • DTC WELLNESS',
    marqueeCategory: 'SPECIALTY BEVERAGE & DTC',
    filterCategory: 'BEAUTY & SKINCARE',
    year: '2024',
    stack: ['Shopify OS 2.0', 'Custom Liquid', 'CRO'],
    summary:
      'Direct-to-consumer ceremonial matcha store built around story-led brand education, recurring subscription upsells, and 90+ PageSpeed scores.',
    modalOverview:
      'Vibrant direct-to-consumer wellness storefront designed for bundle upsells, brand storytelling, and rapid mobile add-to-carts.',
    architectureNotes:
      'Structured to educate first-time wellness buyers with calm visual pacing, starter-kit bundle upsells in the cart drawer, and optimized media delivery achieving 90+ Core Web Vitals.',
    resultPlaceholder: '+128% Add-to-Cart Lift · 3.9x Bundle Conversion · 96/100 Page Speed Score',
    metrics: ['+128% Add-to-Cart Lift', '3.9x Bundle Conversion', '96/100 Page Speed Score'],
    image: leaflyMatchaImg,
    imageAlt:
      'Leafly Matcha direct-to-consumer wellness Shopify storefront by Pelumi Babalola at K Bright',
    liveUrlPlaceholder: '/projects/leafly-matcha-dtc/',
    deliverables: [
      'Story-led ceremonial matcha PDP & ritual education',
      'Subscription cadence & starter kit bundle upsells',
      '90+ PageSpeed image & Liquid performance optimization',
    ],
  },
];

export const TRACK_RECORD_ITEMS: TrackRecordItem[] = [
  {
    id: 'stores-launched',
    value: '100+',
    title: 'Shopify Stores Launched',
    description:
      'High-converting OS 2.0 storefronts launched across fashion, beauty, activewear, and custom niches.',
  },
  {
    id: 'pagespeed-target',
    value: '90+',
    title: 'PageSpeed Score Target',
    description:
      'Clean, bloat-free Liquid code optimized for Google Core Web Vitals and fast mobile shopping.',
  },
  {
    id: 'satisfaction-rate',
    value: '100%',
    title: 'Client Satisfaction Rate',
    description:
      'Direct communication, transparent milestones, and dedicated post-launch support on every project.',
  },
  {
    id: 'ecommerce-experience',
    value: '5+ Yrs',
    title: 'E-Commerce Experience',
    description:
      'Deep expertise in Shopify architecture, conversion psychology, and scalable storefront systems.',
  },
];

export const GLOBAL_REACH_DATA = {
  eyebrow: 'GLOBAL REACH',
  headline: 'Building High-Converting Shopify Brands Across Every Timezone',
  description:
    'Working remotely from Akure, Ondo State, Nigeria, K Bright collaborates seamlessly with founders and e-commerce teams across North America, the UK, Europe, and global DTC markets.',
  regions: [
    {
      region: 'North America',
      detail: 'US & Canada DTC Storefronts · EST/PST Async & Calls',
    },
    {
      region: 'United Kingdom & EU',
      detail: 'UK & European Retail · Multi-Currency & VAT Flows',
    },
    {
      region: 'West Africa',
      detail: 'Akure & Lagos Hub · Regional & Cross-Border Commerce',
    },
    {
      region: 'Asia-Pacific',
      detail: 'APAC Sourcing, Dropshipping & International Logistics',
    },
  ] as GlobalReachRegion[],
};

export const STRATEGIC_IMPACT_DATA = {
  eyebrow: 'STRATEGIC IMPACT',
  headline: 'Your Storefront Should Work For Your Business.',
  description:
    'A great Shopify store is more than clean visuals—it aligns every section, product page, and cart trigger around trust, conversion rate, and effortless scalability.',
  pillars: [
    {
      id: 'build-instant-trust',
      title: 'BUILD INSTANT TRUST',
      description:
        'Clean hierarchy, structured social proof, and cohesive brand identity make first-time visitors confident enough to buy on the spot.',
    },
    {
      id: 'streamline-buyer-journeys',
      title: 'STREAMLINE BUYER JOURNEYS',
      description:
        'Intuitive collection navigation, crisp variant selectors, and slide-out cart drawers remove friction between landing and checkout.',
    },
    {
      id: 'increase-conversions-aov',
      title: 'INCREASE CONVERSIONS & AOV',
      description:
        'Strategic upsells, tiered shipping progress, and mobile-first thumb-zone controls lift cart completions and average order value.',
    },
    {
      id: 'scale-with-custom-liquid',
      title: 'SCALE WITH CUSTOM LIQUID',
      description:
        'Custom metafields and modular OS 2.0 sections let your storefront evolve rapidly as collections and product drops expand.',
    },
  ] as StrategicImpactItem[],
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Who engineers your store',
    kBright: 'Pelumi Babalola directly, end to end',
    agency: 'Delegated to junior contractors',
    template: 'Unconfigured DIY theme install',
  },
  {
    criterion: 'Shopify & Liquid code quality',
    kBright: 'Clean OS 2.0 & native Custom Liquid',
    agency: 'Heavy third-party app stacking',
    template: 'Bloated scripts & slow mobile LCP',
  },
  {
    criterion: 'Conversion & AOV architecture',
    kBright: 'Built-in CRO drawers, swatches & upsells',
    agency: 'Extra retainer fees for CRO tweaks',
    template: 'Generic default buy-box layout',
  },
  {
    criterion: 'Store ownership at launch',
    kBright: '100% Shopify admin, theme & domain control',
    agency: 'Often locked to ongoing agency fees',
    template: 'No dedicated technical support',
  },
];

export interface BookingServiceOption {
  id: string;
  name: string;
  turnaround: string;
  priceLabel: string;
  popular?: boolean;
  pricingPackageName: string;
}

export interface OfficialProfileItem {
  id: string;
  platform: string;
  handle: string;
  badge: string;
  href: string;
  external: boolean;
}

export const TECH_STACK_MARQUEE: string[] = [
  'SHOPIFY',
  'SHOPIFY PLUS',
  'SHOPIFY OS 2.0',
  'CUSTOM LIQUID',
  'CONVERSION RATE OPTIMIZATION',
  'FIGMA',
  'HTML5',
  'CSS3',
  'JAVASCRIPT',
  'TECHNICAL SEO',
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter-landing-store',
    tierLabel: 'Single-Product Launch',
    name: 'STARTER | SINGLE-PRODUCT / LANDING STORE',
    tagline:
      'Ideal for single-product Shopify launches, brand landing pages, and lean dropshipping tests.',
    pricePlaceholder: '$250',
    timelinePlaceholder: 'Fixed Rate • One-time payment',
    features: [
      'Custom Shopify OS 2.0 1-Page / High-Converting Landing Layout',
      'Mobile-First Responsive Design & Fast Loading',
      'Essential On-Page Shopify SEO & Analytics Setup',
      'Persuasive Hero Section & Sticky Add-to-Cart CTA',
      'Payment Gateway & Basic Shipping Configuration',
      '7-Day Fast Delivery + 14 Days Post-Launch Support',
    ],
    ctaLabel: 'BOOK THIS PACKAGE',
  },
  {
    id: 'redesign-cro-upgrade',
    tierLabel: 'Store Refresh & CRO',
    name: 'REDESIGN | SHOPIFY STORE & CRO UPGRADE',
    tagline:
      'Transform an existing sluggish or outdated store into a modern, high-converting Shopify storefront.',
    pricePlaceholder: '$500',
    timelinePlaceholder: 'Fixed Rate • One-time payment',
    features: [
      'Complete Visual & UI/UX Storefront Facelift',
      'Shopify OS 2.0 Theme Migration & Custom Liquid Tweaks',
      'Mobile Responsiveness & Speed Optimization (85+ Score)',
      'Conversion Rate Optimization (CRO) & Cart Drawer Upgrades',
      'Improved Collection Filtering & Product Page Layouts',
      '7–10 Days Delivery + 14 Days Post-Launch Support',
    ],
    ctaLabel: 'BOOK THIS PACKAGE',
  },
  {
    id: 'growth-full-ecommerce',
    tierLabel: 'Full Storefront Build',
    name: 'GROWTH | FULL SHOPIFY E-COMMERCE BUILD',
    tagline:
      'Complete custom Shopify store engineered to turn cold traffic into loyal repeat buyers.',
    pricePlaceholder: '$1,000',
    timelinePlaceholder: 'Fixed Rate • One-time payment',
    featured: true,
    features: [
      'Bespoke Multi-Page Shopify OS 2.0 Architecture',
      'Custom Liquid Product Pages with Upsells, Bundles & Cross-Sells',
      'Advanced Speed Optimization (90+ Google PageSpeed)',
      'Custom Brand Banners, Trust Badges & Visual Hierarchy',
      'Global Payment Gateways, Shipping Zones & Multi-Currency',
      'Email Marketing & Abandoned Cart Flow Integration',
      '14-Day Delivery + 30 Days Free Dedicated Support',
    ],
    ctaLabel: 'BOOK THIS PACKAGE',
  },
  {
    id: 'scale-shopify-plus-liquid',
    tierLabel: 'Custom Ecosystem',
    name: 'SCALE | SHOPIFY PLUS & CUSTOM LIQUID ECOSYSTEM',
    tagline:
      'Enterprise-grade custom Shopify architecture for high-volume catalogs, custom portals, and scaling DTC brands.',
    pricePlaceholder: '$2,500',
    timelinePlaceholder: 'Fixed Rate • One-time payment',
    features: [
      'Custom-Coded Shopify Theme & Advanced Liquid Sections',
      'Password-Protected Wholesale / Team Portals & Custom Builders',
      'High-Volume Catalog Architecture & Predictive Search UX',
      'Advanced Conversion Funnels, Subscriptions & Bundle Logic',
      'Technical On-Page SEO Schema & Core Web Vitals Mastery',
      '21-Day Dedicated Build Timeline + VIP Priority Support',
    ],
    ctaLabel: 'BOOK THIS PACKAGE',
  },
];

export const PROCESS_STEPS: (ProcessStep & { bullets: string[] })[] = [
  {
    id: 'discover',
    title: 'DISCOVER',
    durationPlaceholder: 'Discovery',
    description: 'We audit your brand, niche, competitors, and revenue goals.',
    output: 'Discovery & CRO Audit Map',
    bullets: [
      'Comprehensive store & niche discovery alignment',
      'Competitor audit & conversion gap analysis',
      'Target buyer journey & UX mapping',
    ],
  },
  {
    id: 'strategize',
    title: 'STRATEGIZE',
    durationPlaceholder: 'Strategy',
    description: 'I architect your Shopify OS 2.0 layout, navigation, and upsell flow.',
    output: 'OS 2.0 Wireframe & Funnel Architecture',
    bullets: [
      'Collection hierarchy & menu architecture',
      'High-converting product page wireframes',
      'Cart drawer upsell & cross-sell strategy',
    ],
  },
  {
    id: 'design-and-build',
    title: 'DESIGN & BUILD',
    durationPlaceholder: 'Engineering',
    description: 'I design and develop a fast, custom-coded Shopify storefront.',
    output: 'Live Custom Liquid Staging Build',
    bullets: [
      'Custom UI/UX storefront design',
      'Responsive Shopify OS 2.0 & Liquid development',
      'Speed optimization 90+ PageSpeed & on-page SEO',
    ],
  },
  {
    id: 'launch-and-grow',
    title: 'LAUNCH & GROW',
    durationPlaceholder: 'Launch',
    description: 'We test, connect payments, and launch your store for global sales.',
    output: 'Global Storefront Launch & Walkthrough',
    bullets: [
      'Cross-browser, mobile & checkout QA testing',
      'Domain connection, shipping zones & payment setup',
      '1-on-1 Shopify dashboard walkthrough & support',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-carlos',
    quotePlaceholder:
      'Pelumi built our custom team jersey store with a private access-code TeamHub that made bulk ordering effortless for our clients. The mobile layout is fast, clean, and super easy for teams to use.',
    clientNamePlaceholder: 'Carlos M.',
    roleCompanyPlaceholder: 'Founder · TIENDADEPORTIVANY',
    projectType: 'Custom Liquid TeamHub',
  },
  {
    id: 'testimonial-brianna',
    quotePlaceholder:
      'Our beauty storefront went from cluttered to luxury overnight. Pelumi redesigned our product pages with clear lash and nail variant selectors, and customers immediately noticed how smooth mobile checkout feels.',
    clientNamePlaceholder: 'Brianna T.',
    roleCompanyPlaceholder: 'Creative Director · Luxe Lash & Nail Studio',
    projectType: 'Luxury Beauty Storefront',
  },
  {
    id: 'testimonial-daniel',
    quotePlaceholder:
      'Working with K Bright was the best investment we made for our store redesign. Page speed jumped right away, our product bundles convert much better, and Pelumi communicated clearly at every milestone.',
    clientNamePlaceholder: 'Daniel K.',
    roleCompanyPlaceholder: 'E-Commerce Founder · Apex Apparel Co.',
    projectType: 'Shopify Redesign & CRO',
  },
];

export const BOOKING_WHY_ITEMS = [
  {
    title: 'Priority Calendar Reservation',
    description:
      'Lock in your build slot directly on K Bright’s project calendar with zero delays.',
  },
  {
    title: 'Instant WhatsApp & Email Confirmation',
    description:
      'Receive immediate booking confirmation and a direct line for fast project communication.',
  },
  {
    title: '100% Fixed Quotes & Confidentiality',
    description:
      'Every project is backed by NDA protection and clear milestone pricing.',
  },
];

export const BOOKING_SERVICES: BookingServiceOption[] = [
  {
    id: 'booking-starter',
    name: 'Starter Shopify / Landing Store',
    turnaround: 'Est. Turnaround: 7 Days',
    priceLabel: 'From $250',
    pricingPackageName: 'STARTER | SINGLE-PRODUCT / LANDING STORE',
  },
  {
    id: 'booking-redesign',
    name: 'Shopify Store Redesign & CRO',
    turnaround: 'Est. Turnaround: 7–10 Days',
    priceLabel: 'From $500',
    pricingPackageName: 'REDESIGN | SHOPIFY STORE & CRO UPGRADE',
  },
  {
    id: 'booking-growth',
    name: 'Full Shopify E-Commerce Build',
    turnaround: 'Est. Turnaround: 14 Days',
    priceLabel: 'From $1,000',
    popular: true,
    pricingPackageName: 'GROWTH | FULL SHOPIFY E-COMMERCE BUILD',
  },
  {
    id: 'booking-scale',
    name: 'Shopify Plus & Custom Liquid Ecosystem',
    turnaround: 'Est. Turnaround: 21 Days',
    priceLabel: 'From $2,500',
    pricingPackageName: 'SCALE | SHOPIFY PLUS & CUSTOM LIQUID ECOSYSTEM',
  },
  {
    id: 'booking-speed-seo',
    name: 'Shopify Speed & On-Page SEO Audit',
    turnaround: 'Est. Turnaround: 3–5 Days',
    priceLabel: 'From $150',
    pricingPackageName: 'Shopify Speed & On-Page SEO Audit',
  },
];

export const BOOKING_TIME_SLOTS: string[] = [
  '09:00 AM (WAT / GMT+1)',
  '11:30 AM (WAT / GMT+1)',
  '02:00 PM (WAT / GMT+1)',
  '04:30 PM (WAT / GMT+1)',
  '07:00 PM (WAT / GMT+1)',
];

export const OFFICIAL_PROFILES: OfficialProfileItem[] = [
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    handle: '+234 816 216 1531',
    badge: 'INSTANT CHAT',
    href: 'https://wa.me/2348162161531',
    external: true,
  },
  {
    id: 'email',
    platform: 'Email',
    handle: 'babalolapelumi42@gmail.com',
    badge: 'DIRECT ENQUIRIES',
    href: 'mailto:babalolapelumi42@gmail.com',
    external: false,
  },
  {
    id: 'behance',
    platform: 'Behance',
    handle: 'behance.net/babalolapelumi',
    badge: 'PORTFOLIO & CASE STUDIES',
    href: 'https://behance.net/babalolapelumi',
    external: true,
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'Pelumi Babalola',
    badge: 'VERIFIED PROFILE',
    href: 'https://www.linkedin.com/in/pelumi-babalola-6a772b405/',
    external: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-who',
    question: 'Who is behind K Bright and where are you based?',
    answer:
      'K Bright is founded by Pelumi Babalola, a Shopify Store Designer & CRO Developer based in Akure, Ondo State, Nigeria, working remotely with e-commerce brands worldwide.',
  },
  {
    id: 'faq-specialization',
    question: 'What Shopify services do you specialize in?',
    answer:
      'I specialize exclusively in Shopify OS 2.0 store design, Shopify CRO redesigns, custom Liquid and private code-gated portals, dropshipping setup, and Shopify speed & on-page SEO optimization.',
  },
  {
    id: 'faq-international',
    question: 'Do you work with international Shopify clients outside Nigeria?',
    answer:
      'Yes. Working remotely from Akure, Ondo State, Nigeria, I collaborate daily with brands across North America, the UK, Europe, West Africa, and Asia-Pacific with clear async updates and live staging links.',
  },
  {
    id: 'faq-editable',
    question: 'Will I be able to edit sections, products, and prices after launch?',
    answer:
      'Yes. Every Shopify storefront is engineered on OS 2.0 with clean theme settings and modular Liquid blocks so your team can update copy, collections, and promotions easily without touching code.',
  },
  {
    id: 'faq-ownership',
    question: 'Do I keep 100% ownership of my Shopify store and custom Liquid theme?',
    answer:
      'Yes, 100%. Upon completion, you retain full administrative ownership of your Shopify store, custom Liquid theme files, connected apps, and domain.',
  },
  {
    id: 'faq-booking',
    question: 'How do I book a Shopify project or contact Pelumi directly?',
    answer:
      'You can select a package and schedule directly via the online booking calendar on this page, email babalolapelumi42@gmail.com directly, or message +234 816 216 1531 on WhatsApp.',
  },
];
