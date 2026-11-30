import type { MouseEvent } from 'react';
import { ArrowUpRight, Check, Code2, Gauge, Layout, ShoppingBag } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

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
    <section id="services" className="py-24 sm:py-28 bg-[#050A17] border-b border-[#111B36]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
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
              <article
                key={service.number}
                className="group flex flex-col justify-between rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] p-7 sm:p-9 hover:border-[#2C4D91] transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#152242]">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg border border-[#1E3160] bg-[#0B1736] flex items-center justify-center text-[#60A5FA] group-hover:border-[#3B82F6] transition-colors">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#60A5FA] tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#7D8FB5]">Specialized Build</span>
                  </div>

                  <h3 className="mt-6 text-xl sm:text-2xl font-bold tracking-tight text-white">
                    <a
                      href={service.slugPath}
                      onClick={(e) => handleServiceLink(e, service.slugPath)}
                      className="hover:text-[#93C5FD] transition-colors"
                    >
                      {service.title}
                    </a>
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-[1.65] text-[#A7B4D1]">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#D6E0F5]"
                      >
                        <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#152242] flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={service.slugPath}
                    onClick={(e) => handleServiceLink(e, service.slugPath)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
                  >
                    <span>Service details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="text-sm font-medium text-[#B8C4DF] hover:text-white transition-colors cursor-pointer"
                  >
                    Discuss this service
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
