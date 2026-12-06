import { Check, Compass, Layers, Minus, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPARISON_ROWS, STRATEGIC_IMPACT_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import {
  EASE_CINEMATIC,
  RevealBlock,
  ScrollZoomFrame,
  TiltSpotlightCard,
} from './motion/MotionPrimitives';

const PILLAR_ICONS = [ShieldCheck, Compass, TrendingUp, Layers];

export function WhyWorkWithMeSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-me"
      className="relative py-24 sm:py-28 bg-near-black text-warm-ivory border-b border-subtle-border overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          eyebrow={STRATEGIC_IMPACT_DATA.eyebrow}
          title={STRATEGIC_IMPACT_DATA.headline}
          description={STRATEGIC_IMPACT_DATA.description}
        />

        {/* 4 Dark-Mode Strategic Impact Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRATEGIC_IMPACT_DATA.pillars.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? ShieldCheck;
            return (
              <RevealBlock key={item.id} delay={idx * 0.08} className="h-full">
                <TiltSpotlightCard
                  spotlightColor="rgba(116, 1, 23, 0.24)"
                  tiltMax={2.4}
                  className="h-full rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center pb-4 border-b border-subtle-border">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-muted-rose/45 bg-deep-burgundy text-soft-rose">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight leading-snug text-warm-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.68] font-normal text-secondary-light">
                      {item.description}
                    </p>
                  </div>
                </TiltSpotlightCard>
              </RevealBlock>
            );
          })}
        </div>

        {/* Mobile Comparison Cards (Zero Horizontal Scroll, Dark Mode) */}
        <div className="md:hidden space-y-4">
          {COMPARISON_ROWS.map((row, idx) => (
            <RevealBlock key={row.criterion} delay={idx * 0.05}>
              <div className="rounded-xl border border-subtle-border glass-card p-5 space-y-3.5">
                <h3 className="text-lg font-medium text-warm-ivory pb-2.5 border-b border-subtle-border">
                  {row.criterion}
                </h3>

                <div className="space-y-2.5 text-sm">
                  <div className="rounded-lg glass-burgundy border border-wine-red px-3.5 py-2.5 text-warm-ivory">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-dusty-blush">
                      K BRIGHT (Pelumi Babalola)
                    </p>
                    <p className="mt-1 flex items-start gap-2 font-medium text-warm-ivory">
                      <Check className="w-4 h-4 text-soft-rose shrink-0 mt-0.5" />
                      <span>{row.kBright}</span>
                    </p>
                  </div>

                  <div className="px-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-text">
                      Traditional Agency
                    </p>
                    <p className="mt-0.5 flex items-start gap-2 text-secondary-light">
                      <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                      <span>{row.agency}</span>
                    </p>
                  </div>

                  <div className="px-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-text">
                      Pre-Built Template
                    </p>
                    <p className="mt-0.5 flex items-start gap-2 text-secondary-light">
                      <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                      <span>{row.template}</span>
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Tablet & Desktop Dark-Mode Comparison Matrix */}
        <ScrollZoomFrame className="hidden md:block">
          <div className="overflow-x-auto rounded-xl border border-muted-rose/30 glass-card shadow-[0_24px_56px_-28px_rgba(0,0,0,0.88)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-subtle-border text-xs font-semibold uppercase tracking-[0.1em] text-dusty-blush">
                  <th className="py-5 px-6">Decision Factor</th>
                  <th className="py-5 px-6 text-warm-ivory bg-burgundy border-t-4 border-t-wine-red">
                    K BRIGHT (Pelumi Babalola)
                  </th>
                  <th className="py-5 px-6">Traditional Agency</th>
                  <th className="py-5 px-6">Pre-Built Template</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle-border text-sm">
                {COMPARISON_ROWS.map((row, idx) => (
                  <motion.tr
                    key={row.criterion}
                    initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.05,
                      ease: EASE_CINEMATIC,
                    }}
                  >
                    <th scope="row" className="py-4 px-6 font-semibold text-warm-ivory">
                      {row.criterion}
                    </th>
                    <td className="py-4 px-6 bg-deep-burgundy/85 text-warm-ivory font-medium">
                      <span className="inline-flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-0.5" />
                        <span>{row.kBright}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-secondary-light">
                      <span className="inline-flex items-start gap-2.5">
                        <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                        <span>{row.agency}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-secondary-light">
                      <span className="inline-flex items-start gap-2.5">
                        <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                        <span>{row.template}</span>
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollZoomFrame>
      </div>
    </section>
  );
}
