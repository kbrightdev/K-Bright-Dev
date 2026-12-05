import type { MouseEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { BRAND } from '../data/portfolioData';
import { SERVICE_PAGES } from '../data/seoRoutes';
import { VERIFIED_SOCIAL_PROFILES } from '../config/siteConfig';
import { RevealBlock } from './motion/MotionPrimitives';

interface FooterProps {
  onNavigate?: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRouteLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-near-black text-warm-ivory py-16 sm:py-20 border-t border-subtle-border">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <RevealBlock yOffset={16}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-subtle-border">
            <div className="lg:col-span-4 space-y-3">
              <a
                href="/"
                onClick={(e) => handleRouteLink(e, '/')}
                data-cursor-text="Home"
                className="inline-block font-display text-3xl tracking-[0.06em] text-warm-ivory hover:text-dusty-blush transition-colors"
              >
                {BRAND.name}
              </a>
              <p className="text-sm text-secondary-light max-w-sm leading-relaxed">
                {BRAND.owner} — {BRAND.role}. {BRAND.locationLine}
              </p>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-text">
                Pages
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleRouteLink(e, '/')}
                    data-cursor-text="Home"
                    className="text-secondary-light hover:text-soft-rose transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about/"
                    onClick={(e) => handleRouteLink(e, '/about/')}
                    data-cursor-text="Bio"
                    className="text-secondary-light hover:text-soft-rose transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/projects/"
                    onClick={(e) => handleRouteLink(e, '/projects/')}
                    data-cursor-text="Projects"
                    className="text-secondary-light hover:text-soft-rose transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="/contact/"
                    onClick={(e) => handleRouteLink(e, '/contact/')}
                    data-cursor-text="Contact"
                    className="text-secondary-light hover:text-soft-rose transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-text">
                Specializations
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICE_PAGES.map((svc) => (
                  <li key={svc.slug}>
                    <a
                      href={svc.path}
                      onClick={(e) => handleRouteLink(e, svc.path)}
                      data-cursor-text="Services"
                      className="text-secondary-light hover:text-soft-rose transition-colors"
                    >
                      {svc.eyebrow}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-text">
                Enquiries
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${BRAND.emailPlaceholder}`}
                    data-cursor-text="Email"
                    className="text-secondary-light hover:text-soft-rose transition-colors"
                  >
                    {BRAND.emailPlaceholder}
                  </a>
                </li>
                <li className="text-xs text-muted-text">{BRAND.locationLine}</li>
                {VERIFIED_SOCIAL_PROFILES.length > 0 ? (
                  VERIFIED_SOCIAL_PROFILES.map((url) => (
                    <li key={url}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-text="Visit"
                        className="text-secondary-light hover:text-soft-rose transition-colors break-all"
                      >
                        {url.replace(/^https?:\/\//, '')}
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="text-xs text-muted-text">
                    Add verified public profiles in siteConfig.ts
                  </li>
                )}
              </ul>
            </div>
          </div>
        </RevealBlock>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted-text">
            © {new Date().getFullYear()} {BRAND.name}. Independent portfolio of {BRAND.owner}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            data-cursor-text="Top"
            className="group inline-flex items-center gap-1.5 text-xs font-medium text-secondary-light hover:text-warm-ivory transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-dusty-blush transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
