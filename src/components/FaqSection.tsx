import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQ_ITEMS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { EASE_CINEMATIC, RevealBlock } from './motion/MotionPrimitives';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-24 sm:py-28 bg-dark-surface border-b border-subtle-border overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <SectionHeading
              index="09"
              eyebrow="FAQ"
              title="Common questions before starting a project."
              description="Answers covering timelines, Shopify OS 2.0 editability, theme ownership, and post-launch support."
            />
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <RevealBlock key={item.id} delay={idx * 0.05} yOffset={14}>
                  <div
                    className={`rounded-xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-wine-red glass-burgundy'
                        : 'border-subtle-border glass-card hover:border-muted-rose/65'
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        data-cursor-text={isOpen ? 'Collapse' : 'Expand'}
                        onClick={() => toggleItem(item.id)}
                        className="w-full px-6 sm:px-7 py-5 flex items-center justify-between gap-4 text-left text-base sm:text-lg font-medium text-warm-ivory hover:text-dusty-blush transition-colors cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
                          className="shrink-0"
                        >
                          <ChevronDown
                            className="w-5 h-5 text-dusty-blush"
                            aria-hidden="true"
                          />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 sm:px-7 pb-6">
                            <p className="text-base leading-[1.68] font-normal text-soft-rose/90 pt-3 border-t border-muted-rose/35">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
