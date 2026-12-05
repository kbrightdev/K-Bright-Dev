import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { RevealBlock } from './motion/MotionPrimitives';

export function ProcessSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 82%', 'end 58%'],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="py-24 sm:py-28 bg-dark-surface border-b border-subtle-border"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="06"
          eyebrow="Development Process"
          title="A predictable four-step build workflow from kickoff to launch."
          description="Clear checkpoints keep projects moving smoothly without guesswork or last-minute scope surprises."
        />

        <div ref={railRef} className="relative">
          {/* Desktop step base rail + scrubbed burgundy progress line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-10 right-10 h-px bg-subtle-border"
          />
          {!prefersReduced ? (
            <motion.div
              aria-hidden="true"
              style={{ scaleX }}
              className="hidden lg:block absolute top-10 left-10 right-10 h-[2px] origin-left bg-gradient-to-r from-wine-red via-dusty-blush to-soft-rose shadow-[0_0_12px_rgba(218,187,183,0.45)]"
            />
          ) : null}

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((phase, idx) => (
              <RevealBlock key={phase.step} delay={idx * 0.09} className="h-full">
                <article className="group h-full flex flex-col justify-between rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card p-7 transition-colors duration-200">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-5 border-b border-subtle-border">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-wine-red bg-deep-burgundy group-hover:bg-wine-red font-display text-xl tracking-[0.04em] text-warm-ivory tabular-nums transition-colors duration-200">
                        {phase.step}
                      </span>
                      <span className="text-xs text-muted-text">{phase.durationPlaceholder}</span>
                    </div>

                    {/* Montserrat Medium 500 — 24px */}
                    <h3 className="mt-5 text-2xl font-medium tracking-tight leading-snug text-warm-ivory">
                      {phase.title}
                    </h3>

                    <p className="mt-3 text-base leading-[1.65] font-normal text-secondary-light">
                      {phase.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-subtle-border">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-text">
                      Deliverable
                    </p>
                    <p className="mt-1 text-sm font-medium text-soft-rose">{phase.output}</p>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
