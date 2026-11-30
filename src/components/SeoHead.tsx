import { useEffect } from 'react';
import {
  ANALYTICS_CONFIG,
  SITE_IDENTITY,
  resolveCanonicalUrl,
} from '../config/siteConfig';
import { buildJsonLdGraph, type SeoRouteMeta } from '../data/seoRoutes';

interface SeoHeadProps {
  meta: SeoRouteMeta;
  faqs?: { question: string; answer: string }[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

export function SeoHead({ meta, faqs }: SeoHeadProps) {
  useEffect(() => {
    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots);

    upsertMeta('property', 'og:type', meta.ogType);
    upsertMeta('property', 'og:site_name', SITE_IDENTITY.brandName);
    upsertMeta('property', 'og:locale', SITE_IDENTITY.locale);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);

    const imagePath = meta.imagePath || SITE_IDENTITY.defaultOgImagePath;
    const imageAlt = meta.imageAlt || SITE_IDENTITY.defaultOgImageAlt;
    const canonicalUrl = resolveCanonicalUrl(meta.path);
    const resolvedOgImage = canonicalUrl
      ? `${resolveCanonicalUrl('')}${imagePath}`
      : imagePath;

    upsertMeta('property', 'og:image', resolvedOgImage);
    upsertMeta('property', 'og:image:alt', imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    // Only emit canonical & og:url when a real production domain is configured
    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalUrl && meta.robots.startsWith('index')) {
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
      upsertMeta('property', 'og:url', canonicalUrl);
    } else {
      if (canonicalLink) canonicalLink.remove();
      removeMeta('property', 'og:url');
    }

    // Update JSON-LD structured data cleanly
    const jsonLd = buildJsonLdGraph(meta, faqs);
    let ldScript = document.head.querySelector<HTMLScriptElement>('script#kbd-jsonld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'kbd-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(jsonLd);

    // Optional Google Analytics 4 pageview when configured via env
    const gaId = ANALYTICS_CONFIG.gaMeasurementId;
    if (gaId && typeof window !== 'undefined') {
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag === 'function') {
        gtag('event', 'page_view', {
          page_title: meta.title,
          page_path: meta.path,
        });
      }
    }
  }, [meta, faqs]);

  return null;
}
