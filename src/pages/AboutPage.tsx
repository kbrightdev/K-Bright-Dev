import type { MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { ABOUT_CONTENT, BRAND, SERVICES } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  KineticHeadline,
  MagneticWrapper,
  RevealBlock,
  ScrollZoomFrame,
  TiltSpotlightCard,
} from '../components/motion/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const routeMeta = SEO_ROUTES['/about/'];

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
          className="pointer-events-none absolute -top-20 right-[-6%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.2)_0%,transparent_70%)] blur-3xl animate-aura-drift"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 py-14 sm:py-20 space-y-6">
          <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-dusty-blush">
                {BRAND.owner} · {BRAND.role}
              </p>
              <KineticHeadline
                as="h1"
                immediate={true}
                className="font-display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.35rem] tracking-[0.02em] leading-[0.98] text-warm-ivory"
                segments={[{ text: routeMeta.h1 }]}
              />
              <RevealBlock immediate={true} delay={0.14} yOffset={12}>
                <p className="text-base leading-[1.7] font-normal text-secondary-light">
                  K Bright Dev is the personal brand of Pelumi, an independent website developer and
                  freelancer based in Nigeria, working directly with businesses, startups, and
                  growing brands worldwide.
                </p>
              </RevealBlock>
              <RevealBlock immediate={true} delay={0.2} yOffset={12}>
                <p className="text-base leading-[1.7] font-normal text-secondary-light">
                  {ABOUT_CONTENT.paragraphs[1]}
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
                    <span>Discuss Your Website</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticWrapper>
                <a
                  href="/projects/"
                  onClick={(e) => handleLink(e, '/projects/')}
                  data-cursor-text="Projects"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-warm-ivory glass-card hover:border-muted-rose border border-subtle-border rounded-lg transition-colors"
                >
                  <span>Explore Selected Projects</span>
                </a>
              </RevealBlock>
            </div>

            <div className="lg:col-span-5">
              <ScrollZoomFrame>
                <div className="rounded-xl border border-muted-rose/35 glass-card p-2.5 max-w-[440px] mx-auto lg:max-w-none shadow-[0_24px_54px_-24px_rgba(0,0,0,0.85)]">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden bg-near-black">
                    <img
                      src={BRAND.portraitImage}
                      alt={BRAND.portraitAlt}
                      width={900}
                      height={1200}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </ScrollZoomFrame>
            </div>
          </div>
        </div>
      </div>

      <section
        aria-labelledby="about-practice-heading"
        className="bg-dark-surface border-y border-subtle-border py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <RevealBlock className="lg:col-span-5 space-y-3">
            <h2
              id="about-practice-heading"
              className="font-sans font-extrabold text-[1.625rem] sm:text-[1.875rem] tracking-[-0.02em] text-warm-ivory"
            >
              Independent Practice, Global Reach
            </h2>
            <p className="text-base leading-relaxed font-normal text-secondary-light">
              Based in Nigeria, working with clients worldwide. Every project is handled directly
              by Pelumi from technical discovery to launch.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-7">
            <div className="rounded-xl border border-muted-rose/30 glass-card p-7">
              <dl className="divide-y divide-subtle-border">
                {ABOUT_CONTENT.principles.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-text">
                      {item.label}
                    </dt>
                    <dd className="text-base font-normal text-warm-ivory">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section
        aria-labelledby="about-specializations-heading"
        className="bg-near-black py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-8">
          <RevealBlock>
            <h2
              id="about-specializations-heading"
              className="font-sans font-extrabold text-[1.625rem] sm:text-[1.875rem] tracking-[-0.02em] text-warm-ivory"
            >
              Core Website Development Specializations
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => (
              <RevealBlock key={service.number} delay={idx * 0.08} className="h-full">
                <TiltSpotlightCard
                  spotlightColor="rgba(116, 1, 23, 0.22)"
                  tiltMax={2.4}
                  className="rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card p-7 transition-colors"
                >
                  <div>
                    <h3 className="text-2xl font-medium text-warm-ivory">{service.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed font-normal text-secondary-light">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-sm sm:text-base text-warm-ivory">
                          <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-1" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-subtle-border">
                    <a
                      href={service.slugPath}
                      onClick={(e) => handleLink(e, service.slugPath)}
                      data-cursor-text="Services"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </TiltSpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
