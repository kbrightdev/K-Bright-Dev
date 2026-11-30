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
    title: 'Freelance Shopify Developer | K Bright Dev — Pelumi',
    metaDescription:
      'Hire Pelumi at K Bright Dev, a freelance Shopify developer in Nigeria building fast, conversion-focused Shopify stores and custom storefronts for businesses worldwide.',
    h1: 'Shopify Website Development for Growing Businesses Worldwide',
    eyebrow: 'Shopify Development',
    intro:
      'As a freelance Shopify developer based in Nigeria, I build clean, dependable online stores for product brands and retail businesses serving local and international markets.',
    audience:
      'Ideal for direct-to-consumer brands, specialty retailers, and businesses launching or upgrading a Shopify storefront.',
    capabilities: [
      {
        heading: 'Store Setup & Theme Customization',
        detail:
          'Structured store architecture, clean collection navigation, custom Liquid section adjustments, and consistent brand styling across mobile and desktop.',
      },
      {
        heading: 'Product & Checkout Usability',
        detail:
          'Clear product pages, variant selectors, shipping and tax configuration support, and streamlined cart flows designed to reduce shopper friction.',
      },
      {
        heading: 'Storefront Speed & SEO Foundations',
        detail:
          'Lean app integration, descriptive image alt text, semantic headings, and clean URL structure to support organic product discovery.',
      },
    ],
    deliverables: [
      'Complete Shopify storefront build or theme refinement',
      'Mobile-first product, collection, and cart templates',
      'Payment gateway, shipping zone, and core app setup',
      'On-page SEO metadata and store handover walkthrough',
    ],
    faqs: [
      {
        question: 'Do you work with international Shopify businesses outside Nigeria?',
        answer:
          'Yes. While based in Nigeria, K Bright Dev works remotely with Shopify merchants and startups across North America, Europe, Africa, and other international regions.',
      },
      {
        question: 'Can you customize an existing Shopify theme without rebuilding from scratch?',
        answer:
          'Yes. I can refine existing Online Store 2.0 themes, improve layout speed, add custom sections, and fix mobile responsiveness issues.',
      },
    ],
    relatedPaths: [
      { label: 'E-commerce Website Development', path: '/services/ecommerce-development/' },
      { label: 'WordPress Website Development', path: '/services/wordpress-development/' },
      { label: 'Selected Projects', path: '/projects/' },
    ],
  },
  {
    slug: 'wordpress-development',
    path: '/services/wordpress-development/',
    title: 'WordPress Website Developer | K Bright Dev — Pelumi',
    metaDescription:
      'Pelumi at K Bright Dev is a WordPress website developer in Nigeria creating fast, maintainable business websites, service portals, and WooCommerce stores worldwide.',
    h1: 'WordPress Website Development Built for Speed and Easy Editing',
    eyebrow: 'WordPress Development',
    intro:
      'I build structured, lightweight WordPress websites that give service businesses, consultants, and organizations complete control over their pages without bloated plugins.',
    audience:
      'Built for service companies, consultancies, publications, and organizations needing flexible content management.',
    capabilities: [
      {
        heading: 'Custom Business Websites & Block Layouts',
        detail:
          'Clean page templates built around the modern WordPress block editor so your team can publish articles, case studies, and landing pages safely.',
      },
      {
        heading: 'WooCommerce & Lead Generation Flows',
        detail:
          'Validated contact and quote forms, service landing pages, and streamlined WooCommerce catalogs when selling products or bookings.',
      },
      {
        heading: 'Performance & Security Hardening',
        detail:
          'Minimal plugin footprint, image optimization, clean permalink structure, and Core Web Vitals tuning for fast page loads.',
      },
    ],
    deliverables: [
      'Custom responsive WordPress website implementation',
      'Clean editorial block patterns for self-service editing',
      'Technical SEO setup, XML sitemap, and contact forms',
      'Security baseline and handover documentation',
    ],
    faqs: [
      {
        question: 'Will I be able to update text and blog posts myself on WordPress?',
        answer:
          'Yes. Every WordPress build is structured with clean editable blocks and clear documentation so your team can update copy and media without breaking layouts.',
      },
      {
        question: 'Do you fix slow or cluttered existing WordPress sites?',
        answer:
          'Yes. I audit heavy themes and unnecessary plugins, optimize assets, and rebuild key templates for cleaner performance.',
      },
    ],
    relatedPaths: [
      { label: 'Squarespace Development', path: '/services/squarespace-development/' },
      { label: 'Shopify Development', path: '/services/shopify-development/' },
      { label: 'Contact Pelumi', path: '/contact/' },
    ],
  },
  {
    slug: 'squarespace-development',
    path: '/services/squarespace-development/',
    title: 'Squarespace Developer | K Bright Dev — Pelumi',
    metaDescription:
      'Work with Pelumi at K Bright Dev, an independent Squarespace developer helping founders, creatives, and service businesses launch refined, custom-styled websites worldwide.',
    h1: 'Squarespace Website Development with Custom Visual Polish',
    eyebrow: 'Squarespace Development',
    intro:
      'Squarespace offers reliable hosting and simple content editing, but standard templates often look generic. I tailor Squarespace layouts with custom CSS, sharper typography, and conversion-focused page flow.',
    audience:
      'Ideal for independent consultants, studios, hospitality brands, and small businesses wanting low-maintenance management with custom polish.',
    capabilities: [
      {
        heading: 'Tailored Fluid Engine Layouts & Custom CSS',
        detail:
          'Refined spacing, custom typography pairings, and bespoke section styling that elevate your Squarespace site beyond off-the-shelf templates.',
      },
      {
        heading: 'Service Pages, Scheduling & Forms',
        detail:
          'Clear service positioning, Acuity/booking integration, portfolio showcases, and structured enquiry pathways.',
      },
      {
        heading: 'Mobile Layout & SEO Configuration',
        detail:
          'Dedicated mobile breakpoint adjustments, descriptive alt tags, clean URL slugs, and social sharing metadata.',
      },
    ],
    deliverables: [
      'Custom-styled Squarespace website setup',
      'Targeted CSS enhancements for distinct brand identity',
      'Mobile and tablet layout fine-tuning',
      'Domain connection guidance and SEO checklist',
    ],
    faqs: [
      {
        question: 'Why hire a Squarespace developer instead of using a default template?',
        answer:
          'Default templates rarely align with your exact brand hierarchy or conversion flow. I structure every page, add targeted CSS refinements, and optimize mobile layouts so the site looks bespoke while remaining easy to edit.',
      },
      {
        question: 'Can you migrate an outdated site onto Squarespace?',
        answer:
          'Yes. I can organize your existing pages, redirect legacy URLs cleanly, and launch an updated Squarespace site without losing structure.',
      },
    ],
    relatedPaths: [
      { label: 'WordPress Development', path: '/services/wordpress-development/' },
      { label: 'About Pelumi', path: '/about/' },
      { label: 'Selected Projects', path: '/projects/' },
    ],
  },
  {
    slug: 'ecommerce-development',
    path: '/services/ecommerce-development/',
    title: 'E-commerce Website Developer | K Bright Dev — Pelumi',
    metaDescription:
      'Pelumi at K Bright Dev is an independent e-commerce website developer based in Nigeria building online stores on Shopify, WooCommerce, and custom React storefronts worldwide.',
    h1: 'E-commerce Website Development Engineered to Convert',
    eyebrow: 'E-commerce Development',
    intro:
      'From Shopify and WooCommerce builds to custom React storefronts, I engineer online stores with fast catalog browsing, transparent product details, and smooth mobile checkouts.',
    audience:
      'Designed for retail businesses, direct-to-consumer brands, and digital product sellers scaling online revenue.',
    capabilities: [
      {
        heading: 'Platform Selection & Store Architecture',
        detail:
          'Honest technical guidance on choosing Shopify, WooCommerce, or a custom front-end based on your catalog size, payment needs, and team workflow.',
      },
      {
        heading: 'High-Clarity Product Merchandising',
        detail:
          'Structured category filtering, high-resolution product galleries, clear pricing and shipping information, and accessible cart controls.',
      },
      {
        heading: 'Checkout Reliability & Speed',
        detail:
          'Fast image delivery, minimal script bloat, and thorough mobile testing across checkout and order confirmation steps.',
      },
    ],
    deliverables: [
      'Complete e-commerce storefront (Shopify, WooCommerce, or custom)',
      'Product catalog, filtering, and cart flow implementation',
      'Payment, shipping, and transactional setup',
      'Performance optimization and launch QA testing',
    ],
    faqs: [
      {
        question: 'Which e-commerce platform do you recommend for most businesses?',
        answer:
          'Shopify is often the cleanest choice for dedicated product brands, while WooCommerce works well when tight WordPress content integration is needed. Custom React storefronts fit specialized product configurators or SaaS-hybrid models.',
      },
      {
        question: 'Do you support international currencies and payment gateways?',
        answer:
          'Yes. I configure region-appropriate payment gateways and multi-currency options suited to your target markets.',
      },
    ],
    relatedPaths: [
      { label: 'Shopify Website Development', path: '/services/shopify-development/' },
      { label: 'WordPress Website Development', path: '/services/wordpress-development/' },
      { label: 'Start an E-commerce Project', path: '/contact/' },
    ],
  },
];

export const SEO_ROUTES: Record<string, SeoRouteMeta> = {
  '/': {
    path: '/',
    title: 'K Bright Dev | Freelance Shopify, WordPress & Web Developer',
    description:
      'Pelumi at K Bright Dev builds professional Shopify, WordPress and Squarespace websites for businesses worldwide. Explore projects and discuss your next website.',
    h1: 'Building Professional Websites That Move Businesses Forward.',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: SITE_IDENTITY.defaultOgImageAlt,
  },
  '/about/': {
    path: '/about/',
    title: 'About Pelumi | Independent Website Developer — K Bright Dev',
    description:
      'Meet Pelumi, the independent website developer behind K Bright Dev in Nigeria. Learn about his Shopify, WordPress, Squarespace, and custom React workflow for global clients.',
    h1: 'About Pelumi & K Bright Dev — Independent Website Development',
    ogType: 'profile',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about/' },
    ],
    imagePath: SITE_IDENTITY.portraitImagePath,
    imageAlt: 'Portrait of Pelumi, independent website developer at K Bright Dev in Nigeria',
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
      { name: 'Shopify Development', path: '/services/shopify-development/' },
    ],
    serviceSchema: {
      name: 'Shopify Website Development',
      serviceType: 'Freelance Shopify Development',
      description: SERVICE_PAGES[0].metaDescription,
    },
    imagePath: '/images/ecommerce-audio-storefront-shopify-architecture-k-bright-dev.jpg',
    imageAlt: 'Shopify and e-commerce storefront UI built by K Bright Dev',
  },
  '/services/wordpress-development/': {
    path: '/services/wordpress-development/',
    title: SERVICE_PAGES[1].title,
    description: SERVICE_PAGES[1].metaDescription,
    h1: SERVICE_PAGES[1].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'WordPress Development', path: '/services/wordpress-development/' },
    ],
    serviceSchema: {
      name: 'WordPress Website Development',
      serviceType: 'WordPress Web Development',
      description: SERVICE_PAGES[1].metaDescription,
    },
    imagePath: '/images/architecture-consultancy-website-k-bright-dev.jpg',
    imageAlt: 'Corporate website interface developed by K Bright Dev',
  },
  '/services/squarespace-development/': {
    path: '/services/squarespace-development/',
    title: SERVICE_PAGES[2].title,
    description: SERVICE_PAGES[2].metaDescription,
    h1: SERVICE_PAGES[2].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Squarespace Development', path: '/services/squarespace-development/' },
    ],
    serviceSchema: {
      name: 'Squarespace Website Development',
      serviceType: 'Squarespace Web Development',
      description: SERVICE_PAGES[2].metaDescription,
    },
    imagePath: '/images/studio-workspace-booking-web-app-k-bright-dev.jpg',
    imageAlt: 'Service booking and showcase web layout by K Bright Dev',
  },
  '/services/ecommerce-development/': {
    path: '/services/ecommerce-development/',
    title: SERVICE_PAGES[3].title,
    description: SERVICE_PAGES[3].metaDescription,
    h1: SERVICE_PAGES[3].h1,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'E-commerce Development', path: '/services/ecommerce-development/' },
    ],
    serviceSchema: {
      name: 'E-commerce Website Development',
      serviceType: 'E-commerce Web Development',
      description: SERVICE_PAGES[3].metaDescription,
    },
    imagePath: '/images/ecommerce-audio-storefront-shopify-architecture-k-bright-dev.jpg',
    imageAlt: 'E-commerce website storefront showcase by Pelumi at K Bright Dev',
  },
  '/projects/': {
    path: '/projects/',
    title: 'Web Development Portfolio & Projects | K Bright Dev',
    description:
      'Explore selected web applications, e-commerce storefronts, and business websites engineered by Pelumi at K Bright Dev for modern brands.',
    h1: 'Selected Web Development Projects & Case Showcases',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'K Bright Dev portfolio projects overview',
  },
  '/projects/treasury-cash-flow-web-platform/': {
    path: '/projects/treasury-cash-flow-web-platform/',
    title: 'Treasury & Cash-Flow Web Platform Case Showcase | K Bright Dev',
    description:
      'Custom React and TypeScript financial dashboard interface showcasing multi-account cash flow visibility and accessible dark-surface UI by K Bright Dev.',
    h1: 'Treasury & Cash-Flow Web Platform',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
      {
        name: 'Treasury & Cash-Flow Web Platform',
        path: '/projects/treasury-cash-flow-web-platform/',
      },
    ],
    imagePath: '/images/treasury-cash-flow-web-application-k-bright-dev.jpg',
    imageAlt: 'Treasury and cash-flow SaaS web platform UI screenshot by K Bright Dev',
  },
  '/projects/reference-audio-hardware-storefront/': {
    path: '/projects/reference-audio-hardware-storefront/',
    title: 'Reference Audio Hardware Storefront Showcase | K Bright Dev',
    description:
      'Editorial e-commerce storefront architecture featuring clean product grids, cart flows, and mobile-first checkout UX engineered by Pelumi at K Bright Dev.',
    h1: 'Reference Audio Hardware Storefront',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
      {
        name: 'Reference Audio Hardware Storefront',
        path: '/projects/reference-audio-hardware-storefront/',
      },
    ],
    imagePath: '/images/ecommerce-audio-storefront-shopify-architecture-k-bright-dev.jpg',
    imageAlt: 'Reference audio hardware e-commerce storefront UI screenshot by K Bright Dev',
  },
  '/projects/architecture-engineering-firm-website/': {
    path: '/projects/architecture-engineering-firm-website/',
    title: 'Architecture & Engineering Firm Website Showcase | K Bright Dev',
    description:
      'Structured corporate website with split editorial hero framing and a filterable project archive index built by Pelumi at K Bright Dev.',
    h1: 'Architecture & Engineering Firm Website',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
      {
        name: 'Architecture & Engineering Firm Website',
        path: '/projects/architecture-engineering-firm-website/',
      },
    ],
    imagePath: '/images/architecture-consultancy-website-k-bright-dev.jpg',
    imageAlt: 'Architecture and engineering consultancy website UI screenshot by K Bright Dev',
  },
  '/projects/studio-workspace-booking-portal/': {
    path: '/projects/studio-workspace-booking-portal/',
    title: 'Studio & Workspace Booking Portal Showcase | K Bright Dev',
    description:
      'Interactive studio scheduling web application with weekly calendar availability, location filters, and booking summaries built by K Bright Dev.',
    h1: 'Studio & Workspace Booking Portal',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects/' },
      {
        name: 'Studio & Workspace Booking Portal',
        path: '/projects/studio-workspace-booking-portal/',
      },
    ],
    imagePath: '/images/studio-workspace-booking-web-app-k-bright-dev.jpg',
    imageAlt: 'Studio and workspace booking calendar portal UI screenshot by K Bright Dev',
  },
  '/contact/': {
    path: '/contact/',
    title: 'Contact Pelumi | Hire K Bright Dev for Your Website',
    description:
      'Discuss your Shopify, WordPress, Squarespace, e-commerce, or custom web development project directly with Pelumi at K Bright Dev.',
    h1: 'Start a Website Project with Pelumi at K Bright Dev',
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
    imagePath: SITE_IDENTITY.defaultOgImagePath,
    imageAlt: 'Contact Pelumi at K Bright Dev',
  },
};

export const NOT_FOUND_ROUTE_META: SeoRouteMeta = {
  path: '/404',
  title: 'Page Not Found (404) | K Bright Dev',
  description:
    'The page you requested could not be found on K Bright Dev. Explore web development services, portfolio projects, or contact Pelumi.',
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
 * Generates Schema.org JSON-LD graph strictly representing Pelumi as an independent
 * website developer based in Nigeria serving clients worldwide (no LocalBusiness,
 * no fabricated addresses, reviews, or unverified sameAs links).
 */
export function buildJsonLdGraph(
  meta: SeoRouteMeta,
  faqs?: { question: string; answer: string }[]
): Record<string, unknown> {
  const siteBase = getConfiguredSiteUrl();
  const pageUrl = resolveCanonicalUrl(meta.path);

  const personId = siteBase ? `${siteBase}/#pelumi` : '#pelumi';
  const websiteId = siteBase ? `${siteBase}/#website` : '#website';

  const personNode: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: SITE_IDENTITY.developerName,
    alternateName: SITE_IDENTITY.brandName,
    jobTitle: SITE_IDENTITY.jobTitle,
    description: SITE_IDENTITY.summary,
    homeLocation: {
      '@type': 'Country',
      name: SITE_IDENTITY.baseCountry,
    },
    knowsAbout: SITE_IDENTITY.skills,
  };

  if (siteBase) {
    personNode.url = siteBase;
    personNode.image = `${siteBase}${SITE_IDENTITY.portraitImagePath}`;
  }
  if (VERIFIED_SOCIAL_PROFILES.length > 0) {
    personNode.sameAs = VERIFIED_SOCIAL_PROFILES;
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_IDENTITY.brandName,
    description: SITE_IDENTITY.summary,
    inLanguage: SITE_IDENTITY.language,
    publisher: { '@id': personId },
  };

  if (siteBase) {
    websiteNode.url = `${siteBase}/`;
  }

  const graph: Record<string, unknown>[] = [personNode, websiteNode];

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
    const coreServices = [
      {
        name: 'Shopify Website Development',
        serviceType: 'Freelance Shopify Development',
        description:
          'Custom Shopify online stores, theme customization, and conversion-focused product layouts for businesses worldwide.',
      },
      {
        name: 'WordPress Website Development',
        serviceType: 'WordPress Web Development',
        description:
          'Lightweight, custom-structured WordPress business websites and WooCommerce storefronts.',
      },
      {
        name: 'Squarespace Website Development',
        serviceType: 'Squarespace Web Development',
        description:
          'Custom-styled Squarespace websites with tailored layouts, CSS refinements, and mobile optimization.',
      },
      {
        name: 'E-commerce & Custom Web Development',
        serviceType: 'E-commerce and Custom Website Development',
        description:
          'Custom React and TypeScript web applications, landing pages, and online storefronts optimized for speed.',
      },
    ];

    for (const svc of coreServices) {
      graph.push({
        '@type': 'Service',
        name: svc.name,
        serviceType: svc.serviceType,
        description: svc.description,
        areaServed: SITE_IDENTITY.areaServed,
        provider: { '@id': personId },
      });
    }
  } else if (meta.serviceSchema) {
    const serviceNode: Record<string, unknown> = {
      '@type': 'Service',
      name: meta.serviceSchema.name,
      serviceType: meta.serviceSchema.serviceType,
      description: meta.serviceSchema.description,
      areaServed: SITE_IDENTITY.areaServed,
      provider: { '@id': personId },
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
