import type { MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { ABOUT_CONTENT, BRAND, SERVICES } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';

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
    <div className="bg-[#03060D] py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-16">
        <div className="space-y-6">
          <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#60A5FA]">
                {BRAND.owner} · {BRAND.role}
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
                {routeMeta.h1}
              </h1>
              <p className="text-base sm:text-lg leading-[1.7] text-[#A7B4D1]">
                K Bright Dev is the personal brand of Pelumi, an independent website developer and
                freelancer based in Nigeria, working directly with businesses, startups, and
                growing brands worldwide.
              </p>
              <p className="text-base leading-[1.7] text-[#A7B4D1]">
                {ABOUT_CONTENT.paragraphs[1]}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/contact/"
                  onClick={(e) => handleLink(e, '/contact/')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                >
                  <span>Discuss Your Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="/projects/"
                  onClick={(e) => handleLink(e, '/projects/')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#E2EAFF] bg-[#081229] hover:bg-[#101F45] border border-[#1E3160] rounded-lg transition-colors"
                >
                  <span>Explore Selected Projects</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#1D305E] bg-[#071128] p-2.5 max-w-[440px] mx-auto lg:max-w-none">
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#04070F]">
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
            </div>
          </div>
        </div>

        <section aria-labelledby="about-practice-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-[#14203F] pt-14">
          <div className="lg:col-span-5 space-y-3">
            <h2
              id="about-practice-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              Independent Practice, Global Reach
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#9BA8C7]">
              Based in Nigeria, working with clients worldwide. Every project is handled directly
              by Pelumi from technical discovery to launch.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#172548] bg-[#071024] p-7">
            <dl className="divide-y divide-[#152242]">
              {ABOUT_CONTENT.principles.map((item) => (
                <div key={item.label} className="py-4 first:pt-0 last:pb-0 space-y-1">
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7D8FB5]">
                    {item.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="about-specializations-heading" className="border-t border-[#14203F] pt-14 space-y-8">
          <h2
            id="about-specializations-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
          >
            Core Website Development Specializations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="rounded-2xl border border-[#172548] bg-[#060E21] p-7 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7B4D1]">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-[#D8E2FA]">
                        <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#152242]">
                  <a
                    href={service.slugPath}
                    onClick={(e) => handleLink(e, service.slugPath)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
