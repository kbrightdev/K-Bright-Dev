import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ABOUT_CONTENT, BRAND } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { EASE_CINEMATIC, RevealBlock, useFinePointer } from './motion/MotionPrimitives';

interface AboutSectionProps {
  onNavigate?: (path: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useFinePointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const specY = useTransform(scrollYProgress, [0, 1], [28, -24]);

  const handleAboutLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate('/about/');
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-28 bg-near-black border-b border-subtle-border overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title={ABOUT_CONTENT.headline}
            />

            <div className="space-y-4 text-base leading-[1.7] font-normal text-secondary-light max-w-2xl">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <RevealBlock key={idx} delay={0.08 + idx * 0.08} yOffset={16}>
                  <p>{paragraph}</p>
                </RevealBlock>
              ))}
            </div>

            {/* Clean unboxed 6 Core Shopify Skills grid */}
            <RevealBlock delay={0.18} yOffset={14} className="pt-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush pb-3 border-b border-subtle-border">
                Core Shopify &amp; CRO Capabilities
              </p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {ABOUT_CONTENT.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-warm-ivory"
                  >
                    <Check className="w-4 h-4 text-dusty-blush shrink-0" aria-hidden="true" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </RevealBlock>

            <RevealBlock delay={0.24} yOffset={12} className="pt-2">
              <a
                href="/about/"
                onClick={handleAboutLink}
                data-cursor-text="Bio"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors underline-offset-4 hover:underline decoration-wine-red"
              >
                <span>Read full profile &amp; Shopify approach</span>
                <ArrowUpRight className="w-4 h-4 text-soft-rose transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </RevealBlock>
          </div>

          <motion.div
            style={!prefersReduced && isFinePointer ? { y: specY } : undefined}
            className="lg:col-span-5"
          >
            <RevealBlock
              delay={0.14}
              yOffset={22}
              className="rounded-xl border border-muted-rose/30 glass-card p-7 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-subtle-border">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-dusty-blush">
                    Shopify Practice Profile
                  </p>
                  <h3 className="mt-1.5 text-2xl font-medium tracking-tight text-warm-ivory">
                    {BRAND.owner} · {BRAND.titleName}
                  </h3>
                </div>
                <span className="text-xs font-medium text-muted-text tabular-nums shrink-0">
                  Akure · Global
                </span>
              </div>

              <dl className="divide-y divide-subtle-border">
                {ABOUT_CONTENT.principles.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.1 + idx * 0.06,
                      ease: EASE_CINEMATIC,
                    }}
                    className="py-4 space-y-1"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-text">
                      {item.label}
                    </dt>
                    <dd className="text-base font-normal text-warm-ivory leading-relaxed">
                      {item.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </RevealBlock>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
