import {
  SITE_IDENTITY,
  VERIFIED_SOCIAL_PROFILES,
  getConfiguredSiteUrl,
  resolveCanonicalUrl,
} from '../config/siteConfig.ts';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface ServicePageDetail {
  slug: string;
  path: string;
  title: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  timeline: string;
  intro: string;
  audience: string;
  capabilities: { heading: string; detail: string }[];
  deliverables: string[];
  faqs: { question: string; answer: string }[];
  relatedPaths: { label: string; path: string }[];
}

export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  ogType: 'website' | 'profile';
  robots: string;
  breadcrumbs: BreadcrumbCrumb[];
  serviceSchema?: {
    name: string;
    serviceType: string;
    description: string;
  };
  imagePath?: string;
  imageAlt?: string;
}

export const SERVICE_PAGES: ServicePageDetail[] = [
  {
    slug: 'shopify-development',
    path: '/services/shopify-development/',
    title: 'Full Shopify Store Design | K Bright — Pelumi Babalola',
    metaDescription:
      'Complete OS 2.0 Shopify store launches engineered from the ground up with cohesive branding, clean collection merchandising, mobile UX, and zero-bloat Liquid code.',
    h1: 'Full Shopify Store Design Built for Revenue Growth',
    eyebrow: 'Full Shopify Store Design',
    timeline: '2 – 3 Weeks',
    intro:
      'Complete OS 2.0 Shopify store launches built from the ground up—engineered with cohesive brand styling, conversion-ready product pages, and clean Liquid architecture.',
    audience:
      'Ideal for direct-to-consumer brands, specialty retailers, and founders launching a flagship Shopify storefront.',
    capabilities: [
      {
        heading: 'Shopify OS 2.0 Architecture & Custom Sections',
        detail:
          'Modular Shopify Online Store 2.0 templates with clean section schemas, dynamic metafields, and editorial merchandising flexibility.',
      },
      {
        heading: 'Mobile-First Product & Cart UX',
        detail:
          'High-clarity variant selectors, sticky mobile add-to-cart controls, free-shipping progress drawers, and frictionless checkout flows.',
      },
      {
        heading: 'Launch Setup & SEO Foundations',
        detail:
          'Payment gateways, shipping zones, structured JSON-LD product data, clean URLs, and 90+ PageSpeed optimization.',
      },
    ],
    deliverables: [
      'Complete Shopify OS 2.0 storefront design and build',
      'Mobile-first product, collection, and slide-out cart drawer UX',
      'Payment, shipping, metafield, and essential app setup',
      'On-page Shopify SEO metadata and handover walkthrough',
    ],
    faqs: [
      {
        question: 'Do you work with international Shopify brands outside Nigeria?',
        answer:
          'Yes. Based in Akure, Ondo State, Nigeria, Pelumi Babalola at K Bright partners remotely with Shopify merchants across North America, the UK, Europe, West Africa, and Asia-Pacific.',
      },
      {
        question: 'Will I be able to edit sections and products myself after launch?',
        answer:
          'Yes. Every build uses native Shopify OS 2.0 theme blocks and custom Liquid settings so your team can update copy, imagery, and collections effortlessly.',
      },
    ],
    relatedPaths: [
      { label: 'Shopify Redesign & CRO Upgrade', path: '/services/shopify-cro-redesign/' },
      { label: 'Custom Liquid & Private Portals', path: '/services/custom-liquid-portals/' },
      { label: 'Selected Case Studies', path: '/projects/' },
    ],
  },
  {
    slug: 'shopify-cro-redesign',
    path: '/services/shopify-cro-redesign/',
    title: 'Shopify Redesign & CRO Upgrade | K Bright — Pelumi Babalola',
    metaDescription:
      'Turn slow, underperforming Shopify themes into modern, conversion-focused storefronts with sharper hierarchy, frictionless cart UX, and higher average order value.',
    h1: 'Shopify Redesign & Conversion Rate Optimization (CRO)',
    eyebrow: 'Shopify Redesign & CRO Upgrade',
    timeline: '1 – 2 Weeks',
    intro:
      'Turn slow, generic, or underperforming Shopify themes into sharp, high-trust storefronts with streamlined buyer journeys and higher average order value.',
    audience:
      'Built for active Shopify stores losing traffic at product pages or slide-out cart drawers due to cluttered layouts or slow scripts.',
    capabilities: [
      {
        heading: 'CRO Funnel & Product Page Audit',
        detail:
          'Audit above-the-fold clarity, social proof placement, variant ergonomics, and cart friction to plug conversion leaks.',
      },
      {
        heading: 'Cart Drawer & AOV Upsells',
        detail:
          'Lightweight custom Liquid upsell modules, tiered shipping bars, and bundle recommendations built without slow third-party apps.',
      },
      {
        heading: 'Visual & Brand Elevation',
        detail:
          'Elevated editorial typography, structured image aspect ratios, and consistent brand contrast across desktop and mobile.',
      },
    ],
    deliverables: [
      'Full Shopify CRO audit & redesigned key templates',
      'Slide-out cart upsell & bundle logic in native Liquid',
      'Mobile thumb-zone checkout flow optimization',
      'Before/after performance and Core Web Vitals verification',
    ],
    faqs: [
      {
        question: 'Do I lose my existing products or SEO rankings during a Shopify redesign?',
        answer:
          'No. All URLs, product handles, customer data, and order history stay intact while we publish a freshly engineered Shopify OS 2.0 theme.',
      },
      {
        question: 'How do you increase Average Order Value without bloated apps?',
        answer:
          'By coding lightweight native Liquid upsells, tiered free-shipping bars, and clean bundle selectors directly inside your theme.',
      },
    ],
    relatedPaths: [
      { label: 'Full Shopify Store Design', path: '/services/shopify-development/' },
      { label: 'Shopify Speed & On-Page SEO', path: '/services/shopify-speed-seo/' },
      { label: 'Contact Pelumi Babalola', path: '/contact/' },
    ],
  },
  {
    slug: 'custom-liquid-portals',
    path: '/services/custom-liquid-portals/',
    title: 'Custom Liquid & Private Portals | K Bright — Pelumi Babalola',
    metaDescription:
      'Custom Liquid logic, code-gated private Shopify storefronts, dynamic bundles, metafield filtering, and bespoke storefront features engineered by Pelumi Babalola.',
    h1: 'Custom Liquid Engineering & Private Shopify Portals',
    eyebrow: 'Custom Liquid & Private Portals',
    timeline: '2 – 3 Weeks',
    intro:
      'Bespoke Shopify Liquid logic for code-gated team portals, member-only drops, dynamic product bundles, and custom metafield interfaces beyond off-the-shelf themes.',
    audience:
      'Ideal for sports team stores, B2B/wholesale catalogs, VIP member drops, and brands needing custom interactive Shopify functionality.',
    capabilities: [
      {
        heading: 'Code-Gated & Private Shopify Storefronts',
        detail:
          'Password-protected or invite-code gated team hubs and collection portals with seamless customer verification and custom onboarding.',
      },
      {
        heading: 'Dynamic Bundles & Custom Metafield Architecture',
        detail:
          'Multi-step product configurators, automated tier pricing, and filterable metafield specifications rendered smoothly in Liquid.',
      },
      {
        heading: 'Zero-Bloat Custom Liquid Sections',
        detail:
          'Clean, documented Liquid, HTML, CSS, and vanilla JavaScript blocks controllable directly inside the Shopify Theme Editor.',
      },
    ],
    deliverables: [
      'Custom Liquid sections, snippets, and schema controls',
      'Code-gated portal or multi-collection access flows',
      'Metafield & metaobject catalog wiring',
      'Developer documentation for internal theme maintenance',
    ],
    faqs: [
      {
        question: 'Can you build a private portal for teams or wholesale buyers on standard Shopify?',
        answer:
          'Yes. Using custom Liquid access gates, customer tags, and metafield routing, I build private portals without forcing expensive enterprise workarounds.',
      },
      {
        question: 'Do custom Liquid features survive Shopify theme updates?',
        answer:
          'All custom features are modularized into clean section and snippet files with clear documentation for safe upkeep.',
      },
    ],
    relatedPaths: [
      { label: 'Full Shopify Store Design', path: '/services/shopify-development/' },
      { label: 'Shopify Redesign & CRO Upgrade', path: '/services/shopify-cro-redesign/' },
      { label: 'Selected Case Studies', path: '/projects/' },
    ],
  },
  {
    slug: 'shopify-speed-seo',
    path: '/services/shopify-speed-seo/',
    title: 'Shopify Speed & On-Page SEO | K Bright — Pelumi Babalola',
    metaDescription:
      'Eliminate third-party app bloat, hit 90+ Core Web Vitals PageSpeed targets, and optimize Shopify heading hierarchy, schema, and search discoverability.',
    h1: 'Shopify Speed Optimization & On-Page Technical SEO',
    eyebrow: 'Shopify Speed & On-Page SEO',
    timeline: '3 – 5 Days',
    intro:
      'Eliminate third-party app bloat, tune Liquid rendering and asset loading for 90+ PageSpeed benchmarks, and structure semantic headings, Schema, and metadata for organic growth.',
    audience:
      'Designed for growing Shopify stores experiencing sluggish mobile loads, cumulative layout shift, or weak organic product rankings.',
    capabilities: [
      {
        heading: 'App Bloat Removal & Script Auditing',
        detail:
          'Identify heavy legacy app leftovers, defer non-critical scripts, and replace bulky widgets with crisp native Liquid code.',
      },
      {
        heading: 'Core Web Vitals & Asset Optimization',
        detail:
          'Optimize hero LCP image preloading, responsive srcsets, font loading strategies, and CLS-safe section containers.',
      },
      {
        heading: 'On-Page Shopify SEO & Rich Snippets',
        detail:
          'Clean single-H1 hierarchy, structured Product and Organization JSON-LD, collection SEO copy slots, and keyword-rich image alt metadata.',
      },
    ],
    deliverables: [
      '90+ PageSpeed & Core Web Vitals optimization pass',
      'Dead app script cleanup and Liquid render optimization',
      'Semantic H1/H2/H3 structure & Product JSON-LD markup',
      'Pre/post Lighthouse performance verification report',
    ],
    faqs: [
      {
        question: 'What PageSpeed score do you target for Shopify stores?',
        answer:
          'Every speed optimization pass targets 90+ Core Web Vitals benchmarks on desktop and crisp, sub-second visual load times on mobile networks.',
      },
      {
        question: 'Does removing old Shopify apps break current store data?',
        answer:
          'Never. Only leftover uninstalled app scripts and redundant theme snippets are cleaned up while keeping active integrations safe.',
      },
    ],
    relatedPaths: [
      { label: 'Shopify Redesign & CRO Upgrade', path: '/services/shopify-cro-redesign/' },
      { label: 'Full Shopify Store Design', path: '/services/shopify-development/' },
      { label: 'Book a Project', path: '/contact/' },
    ],
  },
];

export const SEO_ROUTES: Record<string, SeoRouteMeta> = {
  '/': {
    path: '/',
    title: 'Pelumi Babalola | Shopify Store Designer & CRO Developer',
    description:
      'K Bright by Pelumi Babalola builds high-converting Shopify OS 2.0 stores, custom Liquid themes, and fast, SEO-ready e-commerce brands worldwide.',
    h1: 'SHOPIFY STORE DESIGNER & E-COMMERCE DEVELOPER DRIVEN BY HIGH-CONVERTING STOREFRONTS',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: SITE_IDENTITY.defaultOgImageAlt,
  },
  '/about/': {
    path: '/about/',
    title: 'About Pelumi Babalola | K Bright — Shopify Store Designer & CRO Developer',
    description:
      'Meet Pelumi Babalola, founder of K Bright in Akure, Ondo State, Nigeria. Building high-converting Shopify OS 2.0 stores and custom Liquid themes worldwide.',
    h1: 'About Pelumi Babalola & K Bright — Shopify Store Designer & CRO Developer',
    ogType: 'profile',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about/' },
    ],
    imagePath: SITE_IDENTITY.portraitImagePath,
    imageAlt:
      'Pelumi Babalola — Shopify Store Designer and CRO Developer at K Bright in Akure, Ondo State, Nigeria',
  },
  '/services/shopify-development/': {
    path: '/services/shopify-development/',
    title: SERVICE_PAGES[0].title,
    description: SERVICE_PAGES[0].metaDescription,
    h1: SERVICE_PAGES[0].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Full Shopify Store Design', path: '/services/shopify-development/' },
    ],
    serviceSchema: {
      name: 'Full Shopify Store Design',
      serviceType: 'Shopify OS 2.0 Store Design & Development',
      description: SERVICE_PAGES[0].metaDescription,
    },
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Full Shopify Store Design by Pelumi Babalola at K Bright',
  },
  '/services/shopify-cro-redesign/': {
    path: '/services/shopify-cro-redesign/',
    title: SERVICE_PAGES[1].title,
    description: SERVICE_PAGES[1].metaDescription,
    h1: SERVICE_PAGES[1].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Shopify Redesign & CRO Upgrade', path: '/services/shopify-cro-redesign/' },
    ],
    serviceSchema: {
      name: 'Shopify Redesign & CRO Upgrade',
      serviceType: 'Shopify Conversion Rate Optimization & Theme Redesign',
      description: SERVICE_PAGES[1].metaDescription,
    },
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Shopify Redesign and CRO Upgrade by Pelumi Babalola at K Bright',
  },
  '/services/custom-liquid-portals/': {
    path: '/services/custom-liquid-portals/',
    title: SERVICE_PAGES[2].title,
    description: SERVICE_PAGES[2].metaDescription,
    h1: SERVICE_PAGES[2].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Custom Liquid & Private Portals', path: '/services/custom-liquid-portals/' },
    ],
    serviceSchema: {
      name: 'Custom Liquid & Private Portals',
      serviceType: 'Custom Shopify Liquid Development',
      description: SERVICE_PAGES[2].metaDescription,
    },
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Custom Liquid and Private Shopify Portals built by K Bright',
  },
  '/services/shopify-speed-seo/': {
    path: '/services/shopify-speed-seo/',
    title: SERVICE_PAGES[3].title,
    description: SERVICE_PAGES[3].metaDescription,
    h1: SERVICE_PAGES[3].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Shopify Speed & On-Page SEO', path: '/services/shopify-speed-seo/' },
    ],
    serviceSchema: {
      name: 'Shopify Speed & On-Page SEO',
      serviceType: 'Shopify Speed Optimization & On-Page SEO',
      description: SERVICE_PAGES[3].metaDescription,
    },
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Shopify Speed and On-Page SEO optimization by Pelumi Babalola at K Bright',
  },
  '/projects/': {
    path: '/projects/',
    title: 'Shopify Case Studies & Storefronts | K Bright — Pelumi Babalola',
    description:
      'Explore high-converting Shopify OS 2.0 storefronts, custom Liquid team portals, and DTC e-commerce case studies engineered by Pelumi Babalola at K Bright.',
    h1: 'Shopify Stores Built To Make An Impact.',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'K Bright Shopify case studies and storefront portfolio',
  },
  '/projects/tiendadeportivany-custom-teamhub/': {
    path: '/projects/tiendadeportivany-custom-teamhub/',
    title: 'TIENDADEPORTIVANY (Custom TeamHub) Shopify Case Study | K Bright',
    description:
      'Custom Liquid code-gated private Shopify portal with multi-team jersey collections, sizing guides, and lightning-fast checkout flow by Pelumi Babalola.',
    h1: 'TIENDADEPORTIVANY (Custom TeamHub)',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
      {
        name: 'TIENDADEPORTIVANY (Custom TeamHub)',
        path: '/projects/tiendadeportivany-custom-teamhub/',
      },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'TIENDADEPORTIVANY custom Liquid TeamHub Shopify storefront by K Bright',
  },
  '/projects/luxury-nails-lashes-storefront/': {
    path: '/projects/luxury-nails-lashes-storefront/',
    title: 'Luxury Nails & Lashes Storefront Shopify Case Study | K Bright',
    description:
      'High-trust luxury beauty Shopify OS 2.0 storefront featuring clean shade variant UX, slide-out cart upsells, and seamless mobile checkout by Pelumi Babalola.',
    h1: 'Luxury Nails & Lashes Storefront',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
      {
        name: 'Luxury Nails & Lashes Storefront',
        path: '/projects/luxury-nails-lashes-storefront/',
      },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Luxury Nails and Lashes Shopify OS 2.0 beauty storefront by K Bright',
  },
  '/projects/dope-beyond-streetwear/': {
    path: '/projects/dope-beyond-streetwear/',
    title: 'Dope Beyond Streetwear Shopify Case Study | K Bright',
    description:
      'Bold streetwear Shopify theme with drop-ready collection grids, crisp lookbook hierarchy, and quick-add mobile merchandising built by K Bright.',
    h1: 'Dope Beyond',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
      { name: 'Dope Beyond', path: '/projects/dope-beyond-streetwear/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Dope Beyond luxury streetwear Shopify storefront designed by Pelumi Babalola',
  },
  '/projects/adanola-activewear-redesign/': {
    path: '/projects/adanola-activewear-redesign/',
    title: 'Adanola Activewear Shopify CRO Redesign Case Study | K Bright',
    description:
      'Minimalist activewear Shopify OS 2.0 CRO redesign featuring refined swatch UX, dynamic fit previews, and high-speed collection filtering by Pelumi Babalola.',
    h1: 'Adanola',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
      { name: 'Adanola', path: '/projects/adanola-activewear-redesign/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Adanola minimalist activewear Shopify CRO redesign by K Bright',
  },
  '/projects/true-botanicals-phyto-retinol/': {
    path: '/projects/true-botanicals-phyto-retinol/',
    title: 'True Botanicals (Phyto-Retinol) Shopify Case Study | K Bright',
    description:
      'Clean-beauty skincare Shopify launch experience highlighting clinical ingredient benefits, before-and-after storytelling, and subscription retention flows.',
    h1: 'True Botanicals (Phyto-Retinol)',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
      {
        name: 'True Botanicals (Phyto-Retinol)',
        path: '/projects/true-botanicals-phyto-retinol/',
      },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'True Botanicals Phyto-Retinol Shopify skincare storefront by K Bright',
  },
  '/projects/leafly-matcha-dtc/': {
    path: '/projects/leafly-matcha-dtc/',
    title: 'Leafly Matcha DTC Shopify Case Study | K Bright',
    description:
      'Direct-to-consumer ceremonial matcha Shopify storefront built around story-led education, recurring subscription upsells, and 90+ PageSpeed performance.',
    h1: 'Leafly Matcha',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Case Studies', path: '/projects/' },
      { name: 'Leafly Matcha', path: '/projects/leafly-matcha-dtc/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Leafly Matcha DTC Shopify storefront by Pelumi Babalola at K Bright',
  },
  '/contact/': {
    path: '/contact/',
    title: 'Book a Shopify Project | K Bright — Pelumi Babalola',
    description:
      'Discuss your Shopify OS 2.0 store launch, CRO redesign, custom Liquid build, or speed optimization directly with Pelumi Babalola at K Bright.',
    h1: 'Book a Shopify Project with Pelumi Babalola at K Bright',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Book a Shopify project with Pelumi Babalola at K Bright',
  },
};

export const NOT_FOUND_ROUTE_META: SeoRouteMeta = {
  path: '/404',
  title: 'Page Not Found (404) | K Bright',
  description:
    'The page you requested could not be found on K Bright. Explore Shopify services, case studies, or contact Pelumi Babalola.',
  h1: 'Page Not Found',
  ogType: 'website',
  robots: 'noindex, follow',
  breadcrumbs: [{ name: 'Home', path: '/' }],
};

export function normalizePathname(rawPath: string): string {
  const clean = rawPath.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

export function getRouteMeta(pathname: string): { meta: SeoRouteMeta; isFound: boolean } {
  const normalized = normalizePathname(pathname);
  const found = SEO_ROUTES[normalized];
  if (found) {
    return { meta: found, isFound: true };
  }
  return { meta: NOT_FOUND_ROUTE_META, isFound: false };
}

export function getAllIndexableRoutes(): SeoRouteMeta[] {
  return Object.values(SEO_ROUTES);
}

/**
 * Generates Schema.org JSON-LD graph featuring ProfessionalService ("K Bright"),
 * Founder Person ("Pelumi Babalola"), WebSite, Service entries, BreadcrumbList, and FAQPage.
 */
export function buildJsonLdGraph(
  meta: SeoRouteMeta,
  faqs?: { question: string; answer: string }[]
): Record<string, unknown> {
  const siteBase = getConfiguredSiteUrl();
  const pageUrl = resolveCanonicalUrl(meta.path);

  const personId = siteBase ? `${siteBase}/#pelumi-babalola` : '#pelumi-babalola';
  const serviceBrandId = siteBase ? `${siteBase}/#k-bright` : '#k-bright';
  const websiteId = siteBase ? `${siteBase}/#website` : '#website';

  const personNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: SITE_IDENTITY.developerName,
    jobTitle: SITE_IDENTITY.jobTitle,
    email: SITE_IDENTITY.email,
    telephone: SITE_IDENTITY.telephone,
    homeLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE_IDENTITY.city,
        addressRegion: SITE_IDENTITY.state,
        addressCountry: SITE_IDENTITY.baseCountry,
      },
    },
    knowsAbout: SITE_IDENTITY.skills,
    sameAs: VERIFIED_SOCIAL_PROFILES,
  };

  if (siteBase) {
    personNode.url = siteBase;
    personNode.image = `${siteBase}${SITE_IDENTITY.portraitImagePath}`;
  }

  const professionalServiceNode: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': serviceBrandId,
    name: SITE_IDENTITY.brandName,
    description: SITE_IDENTITY.summary,
    founder: { '@id': personId },
    email: SITE_IDENTITY.email,
    telephone: SITE_IDENTITY.telephone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_IDENTITY.city,
      addressRegion: SITE_IDENTITY.state,
      addressCountry: SITE_IDENTITY.baseCountry,
    },
    areaServed: SITE_IDENTITY.areaServed,
    sameAs: VERIFIED_SOCIAL_PROFILES,
  };

  if (siteBase) {
    professionalServiceNode.url = `${siteBase}/`;
    professionalServiceNode.image = `${siteBase}${SITE_IDENTITY.portraitImagePath}`;
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_IDENTITY.brandName,
    description: SITE_IDENTITY.summary,
    inLanguage: SITE_IDENTITY.language,
    publisher: { '@id': serviceBrandId },
  };

  if (siteBase) {
    websiteNode.url = `${siteBase}/`;
  }

  const graph: Record<string, unknown>[] = [professionalServiceNode, personNode, websiteNode];

  if (meta.path === '/' || meta.path === '/about/') {
    const profilePage: Record<string, unknown> = {
      '@type': 'ProfilePage',
      name: meta.title,
      description: meta.description,
      inLanguage: SITE_IDENTITY.language,
      mainEntity: { '@id': personId },
      isPartOf: { '@id': websiteId },
    };
    if (pageUrl) {
      profilePage.url = pageUrl;
    }
    graph.push(profilePage);
  }

  if (meta.path === '/') {
    for (const svc of SERVICE_PAGES) {
      graph.push({
        '@type': 'Service',
        name: svc.eyebrow,
        serviceType: 'Shopify Store Design & CRO Development',
        description: svc.metaDescription,
        areaServed: SITE_IDENTITY.areaServed,
        provider: { '@id': serviceBrandId },
      });
    }
  } else if (meta.serviceSchema) {
    const serviceNode: Record<string, unknown> = {
      '@type': 'Service',
      name: meta.serviceSchema.name,
      serviceType: meta.serviceSchema.serviceType,
      description: meta.serviceSchema.description,
      areaServed: SITE_IDENTITY.areaServed,
      provider: { '@id': serviceBrandId },
    };
    if (pageUrl) {
      serviceNode.url = pageUrl;
    }
    graph.push(serviceNode);
  }

  if (meta.breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((crumb, idx) => {
        const itemUrl = resolveCanonicalUrl(crumb.path);
        const listItem: Record<string, unknown> = {
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
        };
        if (itemUrl) {
          listItem.item = itemUrl;
        }
        return listItem;
      }),
    });
  }

  if (faqs && faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
