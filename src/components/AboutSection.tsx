import type { MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface AboutSectionProps {
  onNavigate?: (path: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const handleAboutLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate('/about/');
  };

  return (
    <section id="about" className="py-24 sm:py-28 bg-[#03060D] border-b border-[#111B36]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title={ABOUT_CONTENT.headline}
            />

            <div className="space-y-4 text-base sm:text-[1.0625rem] leading-[1.7] text-[#A7B4D1] max-w-2xl">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="/about/"
                onClick={handleAboutLink}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
              >
                <span>Read full profile &amp; development approach</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#192950] bg-gradient-to-b from-[#081229] to-[#060D1E] p-7 sm:p-8 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#17264A]">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#60A5FA]">
                  Developer Specification
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {BRAND.owner} · {BRAND.name}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#8CA0C9] tabular-nums">
                Nigeria · Global
              </span>
            </div>

            <dl className="divide-y divide-[#152242]">
              {ABOUT_CONTENT.principles.map((item) => (
                <div key={item.label} className="py-4 space-y-1">
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[#7D8FB5]">
                    {item.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#EEF3FF] leading-relaxed">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
