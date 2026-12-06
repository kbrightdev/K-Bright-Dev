/**
 * Central site & domain configuration for K Bright.
 *
 * DOMAIN SETUP INSTRUCTIONS:
 * Once your domain is purchased, either:
 *   1. Set SITE_URL and VITE_SITE_URL in your environment, OR
 *   2. Enter your purchased domain in CONFIGURED_PRODUCTION_DOMAIN below.
 *
 * Leave blank until a domain is purchased so placeholder canonical URLs are never published.
 */
const CONFIGURED_PRODUCTION_DOMAIN = '';

function readRuntimeEnv(key: string): string {
  if (typeof process !== 'undefined' && process.env && typeof process.env[key] === 'string') {
    return process.env[key] ?? '';
  }
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  if (metaEnv && typeof metaEnv[key] === 'string') {
    return metaEnv[key] ?? '';
  }
  return '';
}

function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return '';
  if (!/^https?:\/\//i.test(trimmed)) return '';
  return trimmed.replace(/\/+$/, '');
}

export function getConfiguredSiteUrl(): string {
  const envUrl =
    readRuntimeEnv('SITE_URL') ||
    readRuntimeEnv('VITE_SITE_URL') ||
    CONFIGURED_PRODUCTION_DOMAIN;
  return normalizeOrigin(envUrl);
}

export function resolveCanonicalUrl(pathname: string): string {
  const base = getConfiguredSiteUrl();
  if (!base) return '';
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${normalizedPath}`;
}

export const ANALYTICS_CONFIG = {
  gaMeasurementId: (
    readRuntimeEnv('VITE_GA_MEASUREMENT_ID') || readRuntimeEnv('GA_MEASUREMENT_ID')
  ).trim(),
  googleSiteVerification: readRuntimeEnv('GOOGLE_SITE_VERIFICATION').trim(),
  bingSiteVerification: readRuntimeEnv('BING_SITE_VERIFICATION').trim(),
};

export const VERIFIED_SOCIAL_PROFILES: string[] = [
  'https://behance.net/babalolapelumi',
  'https://www.linkedin.com/in/pelumi-babalola-6a772b405/',
];

export const SITE_IDENTITY = {
  brandName: 'K Bright',
  brandWordmark: 'K BRIGHT',
  developerName: 'Pelumi Babalola',
  jobTitle: 'Shopify Store Designer & CRO Developer',
  city: 'Akure',
  state: 'Ondo State',
  baseCountry: 'Nigeria',
  location: 'Akure, Ondo State, Nigeria',
  areaServed: 'Worldwide',
  language: 'en',
  locale: 'en_US',
  email: 'babalolapelumi42@gmail.com',
  telephone: '+2348162161531',
  whatsappDisplay: '+234 816 216 1531',
  whatsappUrl: 'https://wa.me/2348162161531',
  behanceUrl: 'https://behance.net/babalolapelumi',
  linkedinUrl: 'https://www.linkedin.com/in/pelumi-babalola-6a772b405/',
  summary:
    'K Bright by Pelumi Babalola builds high-converting Shopify OS 2.0 stores, custom Liquid themes, and fast, SEO-ready e-commerce brands worldwide.',
  skills: [
    'Shopify OS 2.0',
    'Custom Liquid',
    'Conversion Optimization (CRO)',
    'Speed Optimization',
    'Dropshipping Setup',
    'On-Page Shopify SEO',
  ],
  defaultOgImagePath: '/assets/aistudio/d7711e1d-0779-4485-855d-d55eea5572c3_1a0deaff.png',
  defaultOgImageAlt:
    'Pelumi Babalola — Shopify Store Designer and CRO Developer at K Bright in Akure, Ondo State, Nigeria',
  portraitImagePath: '/assets/aistudio/d7711e1d-0779-4485-855d-d55eea5572c3_1a0deaff.png',
  logoPath: '/favicon.svg',
};
