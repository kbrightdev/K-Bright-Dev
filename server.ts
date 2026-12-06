import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import type { ViteDevServer } from 'vite';
import {
  ANALYTICS_CONFIG,
  SITE_IDENTITY,
  getConfiguredSiteUrl,
  resolveCanonicalUrl,
} from './src/config/siteConfig.ts';
import {
  SEO_ROUTES,
  SERVICE_PAGES,
  buildJsonLdGraph,
  getAllIndexableRoutes,
  getRouteMeta,
  type SeoRouteMeta,
} from './src/data/seoRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const INQUIRIES_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.join(INQUIRIES_DIR, 'inquiries.json');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  whatsappPhone?: unknown;
  storeBrand?: unknown;
  packageChoice?: unknown;
  preferredDate?: unknown;
  preferredTime?: unknown;
  timeline?: unknown;
  message?: unknown;
}

interface StoredInquiry {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  whatsappPhone: string;
  storeBrand: string;
  packageChoice: string;
  preferredDate: string;
  preferredTime: string;
  timeline: string;
  message: string;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function appendInquiry(record: StoredInquiry): Promise<void> {
  await fs.mkdir(INQUIRIES_DIR, { recursive: true });

  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as StoredInquiry[];
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

function buildHeadTags(meta: SeoRouteMeta): string {
  const siteBase = getConfiguredSiteUrl();
  const canonicalUrl = resolveCanonicalUrl(meta.path);
  const imagePath = meta.imagePath || SITE_IDENTITY.defaultOgImagePath;
  const imageAlt = meta.imageAlt || SITE_IDENTITY.defaultOgImageAlt;
  const ogImage = siteBase ? `${siteBase}${imagePath}` : imagePath;

  const matchedService = SERVICE_PAGES.find((svc) => svc.path === meta.path);
  const homepageFaqs =
    meta.path === '/'
      ? [
          {
            question: 'Who is behind K Bright and where are you based?',
            answer:
              'K Bright is founded by Pelumi Babalola, a Shopify Store Designer & CRO Developer based in Akure, Ondo State, Nigeria, working remotely with e-commerce brands worldwide.',
          },
          {
            question: 'What Shopify services do you specialize in?',
            answer:
              'I specialize exclusively in Shopify OS 2.0 store design, Shopify CRO redesigns, custom Liquid and private code-gated portals, dropshipping setup, and Shopify speed & on-page SEO optimization.',
          },
          {
            question: 'Do you work with international Shopify clients outside Nigeria?',
            answer:
              'Yes. Working remotely from Akure, Ondo State, Nigeria, I collaborate daily with brands across North America, the UK, Europe, West Africa, and Asia-Pacific.',
          },
        ]
      : matchedService?.faqs;

  const jsonLd = JSON.stringify(buildJsonLdGraph(meta, homepageFaqs)).replace(
    /<\//g,
    '<\\/'
  );

  const lines: string[] = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_IDENTITY.brandName)}" />`,
    `<meta property="og:locale" content="${escapeHtml(SITE_IDENTITY.locale)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ];

  if (canonicalUrl && meta.robots.startsWith('index')) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    lines.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
  }

  if (ANALYTICS_CONFIG.googleSiteVerification) {
    lines.push(
      `<meta name="google-site-verification" content="${escapeHtml(
        ANALYTICS_CONFIG.googleSiteVerification
      )}" />`
    );
  }

  if (ANALYTICS_CONFIG.bingSiteVerification) {
    lines.push(
      `<meta name="msvalidate.01" content="${escapeHtml(
        ANALYTICS_CONFIG.bingSiteVerification
      )}" />`
    );
  }

  if (ANALYTICS_CONFIG.gaMeasurementId) {
    const safeGaId = escapeHtml(ANALYTICS_CONFIG.gaMeasurementId);
    lines.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${safeGaId}"></script>`
    );
    lines.push(
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${safeGaId}');</script>`
    );
  }

  lines.push(`<script id="kbd-jsonld" type="application/ld+json">${jsonLd}</script>`);
  return lines.join('\n    ');
}

function buildCrawlerShellHtml(meta: SeoRouteMeta): string {
  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about/' },
    { label: 'Full Shopify Store Design', path: '/services/shopify-development/' },
    { label: 'Shopify Redesign & CRO Upgrade', path: '/services/shopify-cro-redesign/' },
    { label: 'Custom Liquid & Private Portals', path: '/services/custom-liquid-portals/' },
    { label: 'Shopify Speed & On-Page SEO', path: '/services/shopify-speed-seo/' },
    { label: 'Case Studies', path: '/projects/' },
    { label: 'Contact', path: '/contact/' },
  ];

  const matchedService = SERVICE_PAGES.find((svc) => svc.path === meta.path);

  const bodySection = matchedService
    ? `<p>${escapeHtml(matchedService.intro)}</p>
       <h2>Included Capabilities</h2>
       <ul>${matchedService.capabilities
         .map((c) => `<li><strong>${escapeHtml(c.heading)}</strong>: ${escapeHtml(c.detail)}</li>`)
         .join('')}</ul>`
    : `<p>${escapeHtml(meta.description)}</p>
       <p>${escapeHtml(SITE_IDENTITY.summary)}</p>`;

  return `
    <header>
      <a href="/">${escapeHtml(SITE_IDENTITY.brandWordmark)}</a>
      <nav aria-label="Site Navigation">
        ${navLinks
          .map((link) => `<a href="${escapeHtml(link.path)}">${escapeHtml(link.label)}</a>`)
          .join(' ')}
      </nav>
    </header>
    <main>
      <h1>${escapeHtml(meta.h1)}</h1>
      ${bodySection}
      <h2>Shopify Specializations</h2>
      <ul>
        <li><a href="/services/shopify-development/">Full Shopify Store Design</a></li>
        <li><a href="/services/shopify-cro-redesign/">Shopify Redesign &amp; CRO Upgrade</a></li>
        <li><a href="/services/custom-liquid-portals/">Custom Liquid &amp; Private Portals</a></li>
        <li><a href="/services/shopify-speed-seo/">Shopify Speed &amp; On-Page SEO</a></li>
      </ul>
      <p>Akure, Ondo State, Nigeria (Serving clients worldwide remotely). <a href="/contact/">Book a Project with Pelumi Babalola</a>.</p>
    </main>
  `;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'k-bright-shopify-portfolio' });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as ContactPayload;

    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 200);
    const whatsappPhone = sanitizeText(body.whatsappPhone, 60);
    const storeBrand = sanitizeText(body.storeBrand, 160);
    const packageChoice = sanitizeText(body.packageChoice, 140);
    const preferredDate = sanitizeText(body.preferredDate, 40) || 'Flexible date';
    const preferredTime = sanitizeText(body.preferredTime, 60) || 'Flexible time';
    const timeline = sanitizeText(body.timeline, 120) || `${preferredDate} · ${preferredTime}`;
    const message = sanitizeText(body.message, 4000);

    const fieldErrors: Record<string, string> = {};

    if (!name || name.length < 2) {
      fieldErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!email) {
      fieldErrors.email = 'Please provide a business email so Pelumi can reply.';
    } else if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Please enter a valid email address (e.g. name@brand.com).';
    }
    if (!packageChoice) {
      fieldErrors.packageChoice = 'Please choose a Shopify service option.';
    }
    if (!message || message.length < 15) {
      fieldErrors.message = 'Please share your project objectives (at least 15 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: StoredInquiry = {
      id: `KB-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      name,
      email,
      whatsappPhone,
      storeBrand,
      packageChoice,
      preferredDate,
      preferredTime,
      timeline,
      message,
    };

    try {
      await appendInquiry(record);

      const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
        }).catch(() => {
          // Do not fail user booking if optional webhook forwarding is unavailable
        });
      }

      res.status(201).json({
        id: record.id,
        receivedAt: record.receivedAt,
        status: 'received',
        inquiry: {
          name: record.name,
          email: record.email,
          whatsappPhone: record.whatsappPhone,
          storeBrand: record.storeBrand,
          packageChoice: record.packageChoice,
          preferredDate: record.preferredDate,
          preferredTime: record.preferredTime,
          timeline: record.timeline,
        },
      });
    } catch {
      res.status(500).json({
        error:
          'Unable to save your booking right now. Please try again or email babalolapelumi42@gmail.com.',
      });
    }
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    const siteBase = getConfiguredSiteUrl();
    const lines = ['User-agent: *', 'Allow: /', 'Disallow: /api/'];
    if (siteBase) {
      lines.push(`Sitemap: ${siteBase}/sitemap.xml`);
    }
    res.type('text/plain').send(lines.join('\n') + '\n');
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const siteBase = getConfiguredSiteUrl();
    const routes = getAllIndexableRoutes();

    if (!siteBase) {
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Production domain not yet configured in SITE_URL or src/config/siteConfig.ts; URLs will populate once a domain is purchased. -->
</urlset>
`;
      res.type('application/xml').send(xml);
      return;
    }

    const urlsXml = routes
      .map((route) => {
        const priority =
          route.path === '/'
            ? '1.0'
            : route.path.startsWith('/services/')
              ? '0.9'
              : '0.8';
        return `  <url>
    <loc>${escapeHtml(`${siteBase}${route.path}`)}</loc>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
    res.type('application/xml').send(xml);
  });

  let vite: ViteDevServer | undefined;
  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
    app.use(express.static(path.resolve(__dirname, 'public')));
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
  }

  // Canonical trailing-slash normalization for known subpages (prevents duplicate URL indexing)
  app.use((req: Request, res: Response, next) => {
    if (req.method !== 'GET' || req.path === '/' || req.path.startsWith('/api/')) {
      next();
      return;
    }
    if (!req.path.endsWith('/') && !path.extname(req.path)) {
      const candidate = `${req.path}/`;
      if (SEO_ROUTES[candidate]) {
        const query = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
        res.redirect(301, `${candidate}${query}`);
        return;
      }
    }
    next();
  });

  // Page rendering handler with true HTTP 200 / 404 status codes & crawler-ready HTML
  app.get('*', async (req: Request, res: Response) => {
    // Do not serve HTML fallback for missing static files
    if (path.extname(req.path)) {
      res.status(404).type('text/plain').send('Not Found');
      return;
    }

    const { meta, isFound } = getRouteMeta(req.path);
    const statusCode = isFound ? 200 : 404;

    try {
      const templatePath = IS_PRODUCTION
        ? path.resolve(__dirname, 'dist', 'index.html')
        : path.resolve(__dirname, 'index.html');

      let html = await fs.readFile(templatePath, 'utf-8');
      if (vite) {
        html = await vite.transformIndexHtml(req.originalUrl, html);
      }

      const headTags = buildHeadTags(meta);
      const crawlerShell = buildCrawlerShellHtml(meta);

      html = html.replace(
        /<!--SEO_META_START-->[\s\S]*?<!--SEO_META_END-->/,
        headTags
      );
      html = html.replace('<!--SSR_ROOT_HTML-->', crawlerShell);

      res.status(statusCode).type('text/html').send(html);
    } catch {
      res.status(500).type('text/plain').send('Internal Server Error');
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`K BRIGHT server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer();
