import type { MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND } from '../data/portfolioData';
import { SEO_ROUTES, type ServicePageDetail } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';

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
    <div className="bg-[#03060D] py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-16">
        <div className="space-y-6 max-w-4xl">
          {routeMeta ? (
            <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
          ) : null}

          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#60A5FA]">
            {service.eyebrow} · {BRAND.titleName}
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            {service.h1}
          </h1>

          <p className="text-base sm:text-lg leading-[1.7] text-[#A7B4D1]">{service.intro}</p>

          <p className="text-sm text-[#93C5FD]">
            {BRAND.owner} · {BRAND.locationLine}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/contact/"
              onClick={(e) => handleLink(e, '/contact/')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              <span>Request a Project Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/projects/"
              onClick={(e) => handleLink(e, '/projects/')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#E2EAFF] bg-[#081229] hover:bg-[#101F45] border border-[#1E3160] rounded-lg transition-colors"
            >
              <span>View Portfolio Projects</span>
            </a>
          </div>
        </div>

        <section
          aria-labelledby="service-capabilities-heading"
          className="border-t border-[#14203F] pt-14 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <h2
              id="service-capabilities-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              What Is Included
            </h2>
            <p className="text-sm sm:text-base text-[#9BA8C7]">{service.audience}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.capabilities.map((cap, idx) => (
              <article
                key={cap.heading}
                className="rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] p-7"
              >
                <span className="font-mono text-xs font-semibold text-[#60A5FA] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{cap.heading}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A7B4D1]">{cap.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="service-deliverables-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-[#14203F] pt-14"
        >
          <div className="lg:col-span-6 rounded-2xl border border-[#172548] bg-[#071024] p-7 space-y-5">
            <h2
              id="service-deliverables-heading"
              className="text-xl sm:text-2xl font-bold text-white"
            >
              Core Deliverables
            </h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#DCE5FA]">
                  <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#172548] bg-[#071024] p-7 space-y-5">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Common Questions</h2>
            <div className="space-y-5">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="space-y-1.5">
                  <h3 className="text-base font-semibold text-white">{faq.question}</h3>
                  <p className="text-sm leading-relaxed text-[#A7B4D1]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-label="Related Services and Pages"
          className="border-t border-[#14203F] pt-10 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-sm font-medium text-[#8CA0C9]">Explore related pages:</p>
          <div className="flex flex-wrap items-center gap-4">
            {service.relatedPaths.map((rel) => (
              <a
                key={rel.path}
                href={rel.path}
                onClick={(e) => handleLink(e, rel.path)}
                className="text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
              >
                {rel.label} →
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
