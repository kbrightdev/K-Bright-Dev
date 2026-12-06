import type { MouseEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2 } from 'lucide-react';
import { BRAND } from '../data/portfolioData';
import { SEO_ROUTES, type ServicePageDetail } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  KineticHeadline,
  MagneticWrapper,
  RevealBlock,
  TiltSpotlightCard,
} from '../components/motion/MotionPrimitives';

interface ServiceDetailPageProps {
  service: ServicePageDetail;
  onNavigate: (path: string) => void;
}

export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const routeMeta = SEO_ROUTES[service.path];

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-near-black">
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-8%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.22)_0%,transparent_70%)] blur-3xl animate-aura-drift"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20 space-y-6">
          <div className="space-y-6 max-w-4xl">
            {routeMeta ? (
              <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
            ) : null}

            <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-dusty-blush">
              {service.eyebrow} · {BRAND.titleName}
            </p>

            <KineticHeadline
              as="h1"
              immediate={true}
              className="font-display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.35rem] tracking-[0.02em] leading-[0.98] text-warm-ivory"
              segments={[{ text: service.h1 }]}
            />

            <RevealBlock immediate={true} delay={0.14} yOffset={12}>
              <p className="text-base leading-[1.7] font-normal text-secondary-light">
                {service.intro}
              </p>
            </RevealBlock>

            <RevealBlock immediate={true} delay={0.2} yOffset={10}>
              <p className="text-sm font-medium text-soft-rose">
                {BRAND.owner} · {BRAND.locationLine}
              </p>
            </RevealBlock>

            <RevealBlock
              immediate={true}
              delay={0.24}
              yOffset={12}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticWrapper strength={0.2}>
                <a
                  href="/contact/"
                  onClick={(e) => handleLink(e, '/contact/')}
                  data-cursor-text="Contact"
                  className="btn-sheen group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors shadow-[0_12px_28px_-14px_rgba(116,1,23,0.75)]"
                >
                  <span>Request a Project Quote</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrapper>
              <a
                href="/projects/"
                onClick={(e) => handleLink(e, '/projects/')}
                data-cursor-text="Projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-warm-ivory glass-card hover:border-muted-rose border border-subtle-border rounded-lg transition-colors"
              >
                <span>View Portfolio Projects</span>
              </a>
            </RevealBlock>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="service-capabilities-heading"
        className="bg-dark-surface border-y border-subtle-border py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-8">
          <RevealBlock className="max-w-2xl space-y-2">
            <h2
              id="service-capabilities-heading"
              className="font-sans font-extrabold text-[1.625rem] sm:text-[1.875rem] tracking-[-0.02em] text-warm-ivory"
            >
              What Is Included
            </h2>
            <p className="text-base font-normal text-secondary-light">{service.audience}</p>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.capabilities.map((cap, idx) => (
              <RevealBlock key={cap.heading} delay={idx * 0.08} className="h-full">
                <TiltSpotlightCard
                  spotlightColor="rgba(116, 1, 23, 0.22)"
                  tiltMax={2.8}
                  className="rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card p-7 transition-colors"
                >
                  <div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-muted-rose/45 bg-deep-burgundy text-soft-rose">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-2xl font-medium tracking-tight leading-snug text-warm-ivory">
                      {cap.heading}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed font-normal text-secondary-light">
                      {cap.detail}
                    </p>
                  </div>
                </TiltSpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="service-deliverables-heading"
        className="bg-near-black py-14 sm:py-16 border-b border-subtle-border"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock className="lg:col-span-6">
            <div className="h-full rounded-xl border border-muted-rose/45 glass-burgundy text-warm-ivory p-7 sm:p-8 space-y-5">
              <h2
                id="service-deliverables-heading"
                className="text-2xl font-medium text-warm-ivory"
              >
                Core Deliverables
              </h2>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-soft-rose">
                    <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-6">
            <div className="h-full rounded-xl border border-subtle-border glass-card p-7 sm:p-8 space-y-5">
              <h2 className="text-2xl font-medium text-warm-ivory">Common Questions</h2>
              <div className="space-y-5">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="space-y-1.5">
                    <h3 className="text-base font-semibold text-warm-ivory">{faq.question}</h3>
                    <p className="text-base leading-relaxed font-normal text-secondary-light">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section
        aria-label="Related Services and Pages"
        className="bg-dark-surface py-10"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted-text">Explore related pages:</p>
          <div className="flex flex-wrap items-center gap-5">
            {service.relatedPaths.map((rel) => (
              <a
                key={rel.path}
                href={rel.path}
                onClick={(e) => handleLink(e, rel.path)}
                data-cursor-text="Explore"
                className="text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors underline-offset-4 hover:underline decoration-wine-red"
              >
                {rel.label} →
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
