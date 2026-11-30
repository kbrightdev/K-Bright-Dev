/**
 * Central site & domain configuration for K Bright Dev.
 *
 * DOMAIN SETUP INSTRUCTIONS:
 * Once your domain is purchased, either:
 *   1. Set SITE_URL and VITE_SITE_URL in your environment (e.g. "https://kbrightdev.com"), OR
 *   2. Enter your purchased domain in CONFIGURED_PRODUCTION_DOMAIN below.
 *
 * Leave blank until a domain is purchased so placeholder canonical URLs are never published.
 */
const CONFIGURED_PRODUCTION_DOMAIN = '';

function readRuntimeEnv(key: string): string {
  // Node.js runtime (server.ts)
  if (typeof process !== 'undefined' && process.env && typeof process.env[key] === 'string') {
    return process.env[key] ?? '';
  }
  // Vite client runtime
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

/**
 * Returns the configured production domain origin (without trailing slash),
 * or empty string if the final domain has not been purchased/configured yet.
 */
export function getConfiguredSiteUrl(): string {
  const envUrl =
    readRuntimeEnv('SITE_URL') ||
    readRuntimeEnv('VITE_SITE_URL') ||
    CONFIGURED_PRODUCTION_DOMAIN;
  return normalizeOrigin(envUrl);
}

/**
 * Resolves an absolute URL ONLY when a production domain is configured.
 * Returns empty string when no domain is configured yet so placeholder canonicals are omitted.
 */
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

/**
 * Add your real, verified public profile URLs here (e.g. GitHub, LinkedIn, X)
 * so Schema.org `sameAs` only references active public profiles.
 */
export const VERIFIED_SOCIAL_PROFILES: string[] = [];

export const SITE_IDENTITY = {
  brandName: 'K Bright Dev',
  brandWordmark: 'K BRIGHT DEV',
  developerName: 'Pelumi',
  jobTitle: 'Independent Website Developer',
  baseCountry: 'Nigeria',
  areaServed: 'Worldwide',
  language: 'en',
  locale: 'en_US',
  summary:
    'K Bright Dev is the personal brand of Pelumi, an independent website developer based in Nigeria, working with businesses, startups and growing brands worldwide.',
  skills: [
    'Shopify Website Development',
    'WordPress Website Development',
    'Squarespace Website Development',
    'E-commerce Website Development',
    'Custom Website Development',
    'React & TypeScript Front-End Engineering',
    'Website Optimization & Landing Pages',
  ],
  defaultOgImagePath: '/images/k-bright-dev-social-preview.jpg',
  defaultOgImageAlt:
    'K Bright Dev — Pelumi, Independent Website Developer based in Nigeria serving clients worldwide',
  portraitImagePath: '/images/pelumi-k-bright-dev-independent-web-developer-nigeria.jpg',
  logoPath: '/images/k-bright-dev-logo.svg',
};
