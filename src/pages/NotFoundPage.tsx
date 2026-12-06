import type { MouseEvent } from 'react';
import { ArrowLeft } from 'lucide-react';
import { BRAND } from '../data/portfolioData';
import { KineticHeadline, RevealBlock } from '../components/motion/MotionPrimitives';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="bg-near-black py-24 sm:py-32 border-b border-subtle-border"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <RevealBlock immediate={true} className="max-w-2xl rounded-xl border border-muted-rose/30 glass-card p-8 sm:p-12 space-y-6">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-dusty-blush tabular-nums">
            Error 404 · {BRAND.titleName}
          </p>

          <KineticHeadline
            as="h1"
            id="not-found-heading"
            immediate={true}
            className="font-display text-5xl sm:text-6xl tracking-[0.02em] text-warm-ivory leading-none"
            segments={[{ text: 'Page Not Found' }]}
          />

          <p className="text-base leading-relaxed font-normal text-secondary-light">
            The page you requested does not exist or may have moved. Use the links below to explore
            {BRAND.titleName} Shopify services, case studies, or get in touch with {BRAND.owner}.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              data-cursor-text="Home"
              className="btn-sheen inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Homepage</span>
            </a>

            <a
              href="/projects/"
              onClick={(e) => handleLink(e, '/projects/')}
              data-cursor-text="Projects"
              className="px-5 py-3 text-sm font-semibold text-warm-ivory bg-elevated-surface hover:bg-burgundy border border-subtle-border rounded-lg transition-colors"
            >
              View Projects
            </a>

            <a
              href="/contact/"
              onClick={(e) => handleLink(e, '/contact/')}
              data-cursor-text="Contact"
              className="px-5 py-3 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors"
            >
              Contact Pelumi →
            </a>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
