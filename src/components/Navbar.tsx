import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/portfolioData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
  onSelectProjectInquiry: () => void;
}

export function Navbar({
  currentPath,
  onNavigate,
  onSelectProjectInquiry,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    if (currentPath === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onNavigate('/');
    }
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    routePath: string
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileMenuOpen(false);

    if (currentPath === '/') {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (routePath.startsWith('/#')) {
      onNavigate('/', routePath.slice(1));
    } else {
      onNavigate(routePath);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#03060D]/92 backdrop-blur-md border-[#152242]'
          : 'bg-[#03060D]/75 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={handleBrandClick}
          className="text-base sm:text-lg font-extrabold tracking-[0.07em] text-white whitespace-nowrap shrink-0 hover:text-[#60A5FA] transition-colors"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const targetHref = currentPath === '/' ? link.href : link.routePath;
            return (
              <a
                key={link.label}
                href={targetHref}
                onClick={(e) => handleNavClick(e, link.href, link.routePath)}
                className="text-sm font-medium text-[#B8C4DF] hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#3B82F6] decoration-2"
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSelectProjectInquiry}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#1B2B52] bg-[#081126] text-[#F4F7FF] hover:border-[#3B82F6] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#162241] bg-[#060D1E] px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const targetHref = currentPath === '/' ? link.href : link.routePath;
              return (
                <a
                  key={link.label}
                  href={targetHref}
                  onClick={(e) => handleNavClick(e, link.href, link.routePath)}
                  className="py-3 px-2 text-base font-medium text-[#D5E0F7] hover:text-white border-b border-[#111D3B] last:border-b-0"
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectProjectInquiry();
              }}
              className="mt-4 w-full py-3 px-4 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
