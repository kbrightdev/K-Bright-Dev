import { Award, Clock, Gauge, Globe2, ShoppingBag } from 'lucide-react';
import { GLOBAL_REACH_DATA, TRACK_RECORD_ITEMS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { RevealBlock, TiltSpotlightCard } from './motion/MotionPrimitives';

const TRACK_RECORD_ICONS = [ShoppingBag, Gauge, Award, Clock];

export function TrackRecordSection() {
  return (
    <section
      id="track-record"
      aria-labelledby="track-record-heading"
      className="relative py-24 sm:py-28 bg-dark-surface border-b border-subtle-border overflow-hidden"
    >
      {/* Atmospheric burgundy radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 w-[620px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(116,1,23,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          eyebrow="Proven Track Record"
          title="Conversion-engineered Shopify builds backed by measurable outcomes."
          description="Every engagement combines disciplined Shopify OS 2.0 architecture, Core Web Vitals speed optimization, and transparent cross-timezone delivery."
        />

        {/* 4 Proven Track Record KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRACK_RECORD_ITEMS.map((item, idx) => {
            const Icon = TRACK_RECORD_ICONS[idx] ?? ShoppingBag;
            return (
              <RevealBlock key={item.id} delay={idx * 0.08} className="h-full">
                <TiltSpotlightCard
                  spotlightColor="rgba(116, 1, 23, 0.24)"
                  tiltMax={2.6}
                  className="h-full rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center pb-4 border-b border-subtle-border">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-muted-rose/45 bg-deep-burgundy text-soft-rose">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-5 font-display text-5xl tracking-[0.03em] text-warm-ivory tabular-nums leading-none">
                      {item.value}
                    </p>
                    <h3 className="mt-3 text-xl font-medium tracking-tight text-soft-rose">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] font-normal text-secondary-light">
                      {item.description}
                    </p>
                  </div>
                </TiltSpotlightCard>
              </RevealBlock>
            );
          })}
        </div>

        {/* Global Reach Glass-Burgundy Showcase */}
        <RevealBlock delay={0.14}>
          <div className="rounded-xl border border-muted-rose/40 glass-burgundy p-7 sm:p-10 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
                  <Globe2 className="w-4 h-4 text-soft-rose" aria-hidden="true" />
                  <span>{GLOBAL_REACH_DATA.eyebrow}</span>
                </div>
                <h3
                  id="track-record-heading"
                  className="font-display text-3xl sm:text-4xl tracking-[0.02em] leading-[1.05] text-warm-ivory"
                >
                  {GLOBAL_REACH_DATA.headline}
                </h3>
                <p className="text-base leading-[1.7] font-normal text-soft-rose/90">
                  {GLOBAL_REACH_DATA.description}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {GLOBAL_REACH_DATA.regions.map((item) => (
                  <div
                    key={item.region}
                    className="rounded-lg border border-muted-rose/30 bg-near-black/60 p-4 sm:p-5 space-y-1.5"
                  >
                    <p className="text-base font-semibold text-warm-ivory">{item.region}</p>
                    <p className="text-xs leading-relaxed text-dusty-blush">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
