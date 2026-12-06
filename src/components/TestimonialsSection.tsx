import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { RevealBlock, TiltSpotlightCard } from './motion/MotionPrimitives';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 sm:py-28 bg-near-black border-b border-subtle-border"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="08"
          eyebrow="Client Feedback"
          title="Trusted By E-Commerce Brands That Want To Scale."
          description="Direct feedback from founders and creative leads partnering with Pelumi Babalola at K Bright for custom Shopify storefronts and CRO redesigns."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {TESTIMONIALS.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.08} className="h-full">
              <TiltSpotlightCard
                spotlightColor="rgba(116, 1, 23, 0.18)"
                tiltMax={2.2}
                className="rounded-xl border border-subtle-border hover:border-muted-rose/60 glass-card p-7 sm:p-8 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-subtle-border">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg border border-muted-rose/50 bg-deep-burgundy flex items-center justify-center text-soft-rose">
                        <Quote className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-dusty-blush text-dusty-blush"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-dusty-blush">
                      {item.projectType}
                    </span>
                  </div>

                  <blockquote className="mt-6 text-base leading-[1.7] font-normal text-warm-ivory">
                    “{item.quotePlaceholder}”
                  </blockquote>
                </div>

                <figcaption className="mt-8 pt-5 border-t border-subtle-border">
                  <p className="text-sm font-semibold text-warm-ivory">
                    {item.clientNamePlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-muted-text">{item.roleCompanyPlaceholder}</p>
                </figcaption>
              </TiltSpotlightCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
