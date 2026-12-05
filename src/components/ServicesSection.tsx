import type { MouseEvent } from 'react';
import { ArrowUpRight, Check, Code2, Gauge, Layout, ShoppingBag } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { RevealBlock, TiltSpotlightCard } from './motion/MotionPrimitives';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
  onNavigate?: (path: string) => void;
}

const SERVICE_ICONS = [ShoppingBag, Layout, Code2, Gauge];

export function ServicesSection({ onInquireService, onNavigate }: ServicesSectionProps) {
  const handleServiceLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-28 bg-dark-surface border-b border-subtle-border overflow-hidden"
    >
      {/* Ambient Deep Burgundy depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(102,1,19,0.16)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title="Shopify, WordPress, Squarespace & custom web development."
          description="Every website is built around your business goals, platform requirements, and search visibility—handled directly by Pelumi for clients in Nigeria and worldwide."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Code2;

            return (
              <RevealBlock key={service.number} delay={index * 0.08} className="h-full">
                <TiltSpotlightCard
                  spotlightColor="rgba(116, 1, 23, 0.24)"
                  tiltMax={2.8}
                  className="group rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card p-7 sm:p-9 transition-colors duration-200"
                >
                  <div data-cursor-text="Services">
                    <div className="flex items-center justify-between gap-4 pb-6 border-b border-subtle-border">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-lg border border-muted-rose/50 bg-deep-burgundy flex items-center justify-center text-soft-rose group-hover:bg-wine-red group-hover:border-wine-red group-hover:scale-105 transition-all duration-200 shadow-[0_8px_18px_-8px_rgba(116,1,23,0.7)]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-display text-2xl tracking-[0.04em] text-dusty-blush tabular-nums leading-none">
                          {service.number}
                        </span>
                      </div>
                      <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted-text">
                        Specialized Build
                      </span>
                    </div>

                    {/* Montserrat Medium 500 — 24px (1.5rem) */}
                    <h3 className="mt-6 text-2xl font-medium tracking-tight text-warm-ivory">
                      <a
                        href={service.slugPath}
                        onClick={(e) => handleServiceLink(e, service.slugPath)}
                        data-cursor-text="Details"
                        className="hover:text-dusty-blush transition-colors"
                      >
                        {service.title}
                      </a>
                    </h3>

                    {/* Montserrat Regular 400 — 16px */}
                    <p className="mt-3 text-base leading-[1.68] font-normal text-secondary-light">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-warm-ivory"
                        >
                          <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-subtle-border flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={service.slugPath}
                      onClick={(e) => handleServiceLink(e, service.slugPath)}
                      data-cursor-text="Details"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors"
                    >
                      <span>Service details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      data-cursor-text="Contact"
                      className="text-sm font-medium text-secondary-light hover:text-warm-ivory transition-colors cursor-pointer"
                    >
                      Discuss this service
                    </button>
                  </div>
                </TiltSpotlightCard>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
