import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, NAV_LINKS } from '../data/portfolioData';
import { EASE_CINEMATIC, MagneticWrapper } from './motion/MotionPrimitives';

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

  const isNavActive = (routePath: string): boolean => {
    if (routePath === '/services/shopify-development/') {
      return currentPath.startsWith('/services/');
    }
    if (routePath === '/projects/') {
      return currentPath.startsWith('/projects/');
    }
    return currentPath === routePath;
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'glass-nav border-muted-rose/25'
          : 'bg-near-black/75 backdrop-blur-md border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark in Bebas Neue */}
        <a
          href="/"
          onClick={handleBrandClick}
          data-cursor-text="Home"
          className="font-display text-2xl sm:text-[1.75rem] tracking-[0.06em] text-warm-ivory whitespace-nowrap shrink-0 hover:text-dusty-blush transition-colors"
        >
          {BRAND.name}
        </a>

        {/* Zone 2: 5 concise single-line navigation links in Montserrat */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const targetHref = currentPath === '/' ? link.href : link.routePath;
            const active = isNavActive(link.routePath);
            const cursorLabel =
              link.label === 'About'
                ? 'Bio'
                : link.label === 'Case Studies'
                  ? 'Projects'
                  : link.label;

            return (
              <a
                key={link.label}
                href={targetHref}
                onClick={(e) => handleNavClick(e, link.href, link.routePath)}
                aria-current={active ? 'page' : undefined}
                data-cursor-text={cursorLabel}
                className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'font-semibold text-soft-rose'
                    : 'font-medium text-secondary-light hover:text-warm-ivory'
                }`}
              >
                <span>{link.label}</span>
                {active ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-wine-red via-dusty-blush to-wine-red"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticWrapper className="hidden sm:block" strength={0.22}>
            <button
              type="button"
              onClick={onSelectProjectInquiry}
              data-cursor-text="Contact"
              className="btn-sheen inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine border border-muted-rose/35 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_24px_-12px_rgba(116,1,23,0.8)]"
            >
              Book a Project
            </button>
          </MagneticWrapper>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-subtle-border bg-dark-surface text-warm-ivory hover:border-wine-red transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_CINEMATIC }}
            className="md:hidden overflow-hidden border-t border-subtle-border bg-dark-surface/96 backdrop-blur-lg"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const targetHref = currentPath === '/' ? link.href : link.routePath;
                const active = isNavActive(link.routePath);

                return (
                  <a
                    key={link.label}
                    href={targetHref}
                    onClick={(e) => handleNavClick(e, link.href, link.routePath)}
                    aria-current={active ? 'page' : undefined}
                    className={`py-3 px-2 text-base border-b border-subtle-border last:border-b-0 transition-colors ${
                      active
                        ? 'font-semibold text-soft-rose'
                        : 'font-normal text-secondary-light hover:text-warm-ivory'
                    }`}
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
                className="btn-sheen mt-4 w-full py-3 px-4 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors cursor-pointer"
              >
                Book a Project
              </button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
