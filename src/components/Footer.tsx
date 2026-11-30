import type { MouseEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { BRAND } from '../data/portfolioData';
import { SERVICE_PAGES } from '../data/seoRoutes';
import { VERIFIED_SOCIAL_PROFILES } from '../config/siteConfig';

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
    <footer className="bg-[#02050B] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#14203F]">
          <div className="lg:col-span-4 space-y-3">
            <a
              href="/"
              onClick={(e) => handleRouteLink(e, '/')}
              className="inline-block text-lg font-extrabold tracking-[0.07em] text-white hover:text-[#60A5FA] transition-colors"
            >
              {BRAND.name}
            </a>
            <p className="text-sm text-[#9BA8C7] max-w-sm leading-relaxed">
              {BRAND.owner} — {BRAND.role}. {BRAND.locationLine}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D8FB5]">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleRouteLink(e, '/')}
                  className="text-[#C8D3EB] hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about/"
                  onClick={(e) => handleRouteLink(e, '/about/')}
                  className="text-[#C8D3EB] hover:text-white transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/projects/"
                  onClick={(e) => handleRouteLink(e, '/projects/')}
                  className="text-[#C8D3EB] hover:text-white transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="/contact/"
                  onClick={(e) => handleRouteLink(e, '/contact/')}
                  className="text-[#C8D3EB] hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D8FB5]">
              Specializations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_PAGES.map((svc) => (
                <li key={svc.slug}>
                  <a
                    href={svc.path}
                    onClick={(e) => handleRouteLink(e, svc.path)}
                    className="text-[#C8D3EB] hover:text-white transition-colors"
                  >
                    {svc.eyebrow}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7D8FB5]">
              Enquiries
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND.emailPlaceholder}`}
                  className="text-[#C8D3EB] hover:text-white transition-colors"
                >
                  {BRAND.emailPlaceholder}
                </a>
              </li>
              <li className="text-xs text-[#7D8FB5]">{BRAND.locationLine}</li>
              {VERIFIED_SOCIAL_PROFILES.length > 0 ? (
                VERIFIED_SOCIAL_PROFILES.map((url) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C8D3EB] hover:text-white transition-colors break-all"
                    >
                      {url.replace(/^https?:\/\//, '')}
                    </a>
                  </li>
                ))
              ) : (
                <li className="text-xs text-[#6E7FA3]">
                  Add verified public profiles in siteConfig.ts
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#7D8FB5]">
            © {new Date().getFullYear()} {BRAND.name}. Independent portfolio of {BRAND.owner}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9BA8C7] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
