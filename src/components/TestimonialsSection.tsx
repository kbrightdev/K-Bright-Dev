import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 sm:py-28 bg-[#03060D] border-b border-[#111B36]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="07"
          eyebrow="Client Testimonials"
          title="Verified feedback slots ready for published client outcomes."
          description="Placeholder slots are preserved below rather than inventing endorsements. Replace each card in portfolioData.ts with signed client quotes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#152242]">
                  <div className="w-9 h-9 rounded-lg border border-[#1E3160] bg-[#0B1736] flex items-center justify-center text-[#3B82F6]">
                    <Quote className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-[#8CA0C9]">
                    {item.projectType}
                  </span>
                </div>

                <blockquote className="mt-6 text-sm sm:text-base leading-[1.7] text-[#DCE5FA]">
                  “{item.quotePlaceholder}”
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-5 border-t border-[#152242]">
                <p className="text-sm font-bold text-white">{item.clientNamePlaceholder}</p>
                <p className="mt-1 text-xs text-[#8CA0C9]">{item.roleCompanyPlaceholder}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
