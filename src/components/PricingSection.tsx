import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_PACKAGES, type PricingPackage } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import {
  MagneticWrapper,
  RevealBlock,
  TiltSpotlightCard,
} from './motion/MotionPrimitives';

interface PricingSectionProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-28 bg-near-black border-b border-subtle-border overflow-hidden"
    >
      {/* Restrained atmospheric glow behind featured tier */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/3 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.14)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="06"
          eyebrow="Transparent Pricing Plans"
          title="Simple, Transparent Shopify Investment Plans."
          description="Fixed project rates with clear milestones. Every plan includes full theme ownership, mobile-first UX, conversion strategy, and post-launch support."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <RevealBlock key={pkg.id} delay={idx * 0.08} className="h-full">
                <TiltSpotlightCard
                  spotlightColor={
                    isFeatured ? 'rgba(218, 187, 183, 0.16)' : 'rgba(116, 1, 23, 0.2)'
                  }
                  tiltMax={2.4}
                  className={`rounded-xl p-7 transition-colors duration-200 ${
                    isFeatured
                      ? 'border border-wine-red glass-burgundy text-warm-ivory'
                      : 'border border-subtle-border glass-card text-warm-ivory hover:border-muted-rose/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.1em] tabular-nums ${
                          isFeatured ? 'text-dusty-blush' : 'text-muted-text'
                        }`}
                      >
                        Plan {pkg.tierNumber}
                      </span>
                      {isFeatured ? (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-soft-rose">
                          MOST POPULAR
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-3.5 text-lg font-semibold tracking-tight leading-snug text-warm-ivory">
                      {pkg.name}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-[1.62] font-normal xl:min-h-[4.75rem] ${
                        isFeatured ? 'text-soft-rose/90' : 'text-secondary-light'
                      }`}
                    >
                      {pkg.tagline}
                    </p>

                    <div
                      className={`mt-5 pt-5 border-t ${
                        isFeatured ? 'border-muted-rose/45' : 'border-subtle-border'
                      }`}
                    >
                      <p className="font-display text-5xl tracking-[0.03em] text-warm-ivory tabular-nums leading-none">
                        {pkg.pricePlaceholder}
                      </p>
                      <p
                        className={`mt-2 text-xs font-medium ${
                          isFeatured ? 'text-dusty-blush' : 'text-muted-text'
                        }`}
                      >
                        {pkg.timelinePlaceholder}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-warm-ivory"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-soft-rose' : 'text-dusty-blush'
                            }`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-8 pt-6 border-t ${
                      isFeatured ? 'border-muted-rose/45' : 'border-subtle-border'
                    }`}
                  >
                    <MagneticWrapper strength={0.18}>
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg)}
                        data-cursor-text="Select"
                        className={`btn-sheen group w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          isFeatured
                            ? 'bg-wine-red hover:bg-burgundy text-warm-ivory border border-dusty-blush/35'
                            : 'bg-elevated-surface hover:bg-burgundy text-warm-ivory border border-subtle-border hover:border-wine-red'
                        }`}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </MagneticWrapper>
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
