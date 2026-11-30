import { ArrowUpRight, Check } from 'lucide-react';
import { PRICING_PACKAGES, type PricingPackage } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface PricingSectionProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="py-24 sm:py-28 bg-[#03060D] border-b border-[#111B36]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="05"
          eyebrow="Pricing Packages"
          title="Four structured packages built for easy scope planning."
          description="Package rates and delivery windows below use clearly marked placeholders so they can be updated directly in portfolioData.ts without touching layout code."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg) => {
            const isFeatured = Boolean(pkg.featured);

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-colors duration-200 ${
                  isFeatured
                    ? 'border border-[#3B82F6] bg-gradient-to-b from-[#0E1F4A] to-[#08122C] shadow-[0_24px_60px_-24px_rgba(37,99,235,0.45)]'
                    : 'border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] hover:border-[#2C4D91]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#60A5FA] tabular-nums">
                      Package {pkg.tierNumber}
                    </span>
                    {isFeatured ? (
                      <span className="text-xs font-semibold text-[#93C5FD]">
                        Most Popular
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3.5 text-xl font-bold tracking-tight text-white">
                    {pkg.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.6] text-[#A7B4D1] xl:min-h-[4.25rem]">
                    {pkg.tagline}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#1A2B54]">
                    <p className="font-mono text-[1.85rem] font-bold tracking-tight text-white tabular-nums">
                      {pkg.pricePlaceholder}
                    </p>
                    <p className="mt-1.5 text-xs text-[#8CA0C9]">{pkg.timelinePlaceholder}</p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#D8E2FA]"
                      >
                        <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#1A2B54]">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      isFeatured
                        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-[0_10px_25px_-8px_rgba(37,99,235,0.6)]'
                        : 'bg-[#0F1E44] hover:bg-[#172B5E] text-[#EEF3FF] border border-[#233B74]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
