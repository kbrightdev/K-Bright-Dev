import { Check, Minus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPARISON_ROWS, WHY_WORK_WITH_ME } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import {
  EASE_CINEMATIC,
  RevealBlock,
  ScrollZoomFrame,
} from './motion/MotionPrimitives';

export function WhyWorkWithMeSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-me"
      className="py-24 sm:py-28 bg-warm-ivory text-near-black border-b border-dusty-blush"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="04"
          eyebrow="Why Work With Me"
          title="Senior-level focus without agency overhead or rigid templates."
          description="Choosing an independent developer means direct accountability, cleaner codebases, and decisions aligned around your actual business goals."
          tone="light"
        />

        {/* 4 Pillar Cards on contrasting Warm Ivory relief canvas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <RevealBlock key={item.id} delay={idx * 0.08} className="h-full">
              <div className="h-full rounded-xl border border-dusty-blush bg-soft-rose/55 hover:bg-soft-rose/85 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-[0_14px_30px_-24px_rgba(62,0,9,0.25)]">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-dusty-blush">
                    <span className="font-display text-2xl tracking-[0.04em] text-wine-red tabular-nums leading-none">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true" className="w-6 h-px bg-wine-red/50" />
                  </div>
                  <h3 className="mt-5 text-2xl font-medium tracking-tight leading-snug text-near-black">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.65] font-normal text-deep-burgundy">
                    {item.description}
                  </p>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Mobile Comparison Cards (Zero Horizontal Scroll) */}
        <div className="md:hidden space-y-4">
          {COMPARISON_ROWS.map((row, idx) => (
            <RevealBlock key={row.criterion} delay={idx * 0.05}>
              <div className="rounded-xl border border-dusty-blush bg-white p-5 space-y-3.5 shadow-[0_10px_28px_-20px_rgba(62,0,9,0.2)]">
                <h3 className="text-lg font-medium text-near-black pb-2.5 border-b border-soft-rose">
                  {row.criterion}
                </h3>

                <div className="space-y-2.5 text-sm">
                  <div className="rounded-lg bg-deep-burgundy border border-wine-red px-3.5 py-2.5 text-warm-ivory">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-dusty-blush">
                      K BRIGHT DEV (Pelumi)
                    </p>
                    <p className="mt-1 flex items-start gap-2 font-medium text-warm-ivory">
                      <Check className="w-4 h-4 text-soft-rose shrink-0 mt-0.5" />
                      <span>{row.kBrightDev}</span>
                    </p>
                  </div>

                  <div className="px-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-rose">
                      Traditional Agency
                    </p>
                    <p className="mt-0.5 flex items-start gap-2 text-near-black/80">
                      <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                      <span>{row.agency}</span>
                    </p>
                  </div>

                  <div className="px-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-rose">
                      Pre-Built Template
                    </p>
                    <p className="mt-0.5 flex items-start gap-2 text-near-black/80">
                      <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                      <span>{row.template}</span>
                    </p>
                  </div>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Tablet & Desktop Comparison Matrix with scrubbed zoom entrance */}
        <ScrollZoomFrame className="hidden md:block">
          <div className="overflow-x-auto rounded-xl border border-dusty-blush bg-white shadow-[0_24px_56px_-28px_rgba(62,0,9,0.24)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-dusty-blush text-xs font-semibold uppercase tracking-[0.1em] text-muted-rose">
                  <th className="py-5 px-6">Decision Factor</th>
                  <th className="py-5 px-6 text-warm-ivory bg-burgundy border-t-4 border-t-wine-red">
                    K BRIGHT DEV (Pelumi)
                  </th>
                  <th className="py-5 px-6">Traditional Agency</th>
                  <th className="py-5 px-6">Pre-Built Template</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-rose text-sm">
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
                    <th scope="row" className="py-4 px-6 font-semibold text-near-black">
                      {row.criterion}
                    </th>
                    <td className="py-4 px-6 bg-deep-burgundy text-warm-ivory font-medium">
                      <span className="inline-flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-0.5" />
                        <span>{row.kBrightDev}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-deep-burgundy/85">
                      <span className="inline-flex items-start gap-2.5">
                        <Minus className="w-4 h-4 text-muted-rose shrink-0 mt-0.5" />
                        <span>{row.agency}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 text-deep-burgundy/85">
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
