import { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND, HERO_METRICS } from '../data/portfolioData';
import {
  EASE_CINEMATIC,
  KineticHeadline,
  MagneticWrapper,
  useFinePointer,
} from './motion/MotionPrimitives';

interface HeroProps {
  onStartProject: () => void;
}

export function Hero({ onStartProject }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useFinePointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-dark-surface via-near-black to-near-black pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Differential parallax architectural coordinate grid */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: gridY }}
        className="pointer-events-none absolute -inset-x-0 -top-12 -bottom-16 hero-grid-pattern [mask-image:radial-gradient(ellipse_80%_65%_at_55%_25%,black,transparent)]"
      />

      {/* Atmospheric drifting deep burgundy lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-8%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.28)_0%,rgba(62,0,9,0.12)_42%,transparent_72%)] blur-2xl animate-aura-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(102,1,19,0.18)_0%,transparent_70%)] blur-2xl animate-aura-drift-slow"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
          {/* Left Column: Single H1 Kinetic Masked Bebas Neue Headline */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-dusty-blush"
            >
              <span>{BRAND.owner}</span>
              <motion.span
                aria-hidden="true"
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_CINEMATIC }}
                className="w-7 h-px bg-wine-red origin-left"
              />
              <span className="text-soft-rose">{BRAND.role}</span>
            </motion.div>

            <KineticHeadline
              as="h1"
              immediate={true}
              delay={0.05}
              className="font-display text-[clamp(2.65rem,5.75vw,4.95rem)] tracking-[0.02em] leading-[0.96] text-warm-ivory"
              segments={[
                { text: 'SHOPIFY STORE DESIGNER & E-COMMERCE DEVELOPER DRIVEN BY ' },
                { text: 'HIGH-CONVERTING STOREFRONTS', accent: true },
              ]}
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_CINEMATIC }}
              className="max-w-xl text-base leading-[1.7] font-normal text-secondary-light"
            >
              K Bright by Pelumi Babalola builds high-converting Shopify OS 2.0 stores, custom
              Liquid themes, and fast, SEO-ready e-commerce brands for businesses worldwide—from
              Akure, Ondo State, Nigeria.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EASE_CINEMATIC }}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1"
            >
              <MagneticWrapper className="w-full sm:w-auto" strength={0.25}>
                <a
                  href="#projects"
                  data-cursor-text="Projects"
                  className="btn-sheen group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold uppercase tracking-[0.06em] text-warm-ivory bg-wine-red hover:bg-dark-wine border border-muted-rose/40 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_14px_32px_-14px_rgba(116,1,23,0.75)]"
                >
                  <span>VIEW CASE STUDIES</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper className="w-full sm:w-auto" strength={0.18}>
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    onStartProject();
                  }}
                  data-cursor-text="Contact"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold uppercase tracking-[0.06em] text-warm-ivory glass-card hover:border-muted-rose border border-subtle-border rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>BOOK A PROJECT</span>
                  <ArrowUpRight className="w-4 h-4 text-dusty-blush transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Sub-stats row: 5+ Years Experience · 100+ Shopify Stores Launched · 100% Client Satisfaction */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.42, ease: EASE_CINEMATIC }}
              className="pt-4 border-t border-subtle-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-secondary-light tabular-nums"
            >
              {HERO_METRICS.map((item, index) => (
                <div key={item.label} className="inline-flex items-center gap-x-4">
                  <span>
                    <strong className="font-semibold text-warm-ivory">{item.value}</strong>{' '}
                    <span className="text-muted-text">{item.label}</span>
                  </span>
                  {index < HERO_METRICS.length - 1 ? (
                    <span aria-hidden="true" className="text-wine-red font-bold">
                      ·
                    </span>
                  ) : null}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Parallax Framed Portrait with Selective Glass HUD Caption */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.965, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE_CINEMATIC }}
            style={!prefersReduced && isFinePointer ? { y: portraitY } : undefined}
            className="lg:col-span-5"
          >
            <div className="h-full max-w-[460px] mx-auto lg:max-w-none lg:mx-0 rounded-xl border border-muted-rose/35 glass-card p-2.5 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.92)]">
              <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[540px] rounded-lg overflow-hidden bg-near-black">
                {!imageError ? (
                  <motion.img
                    src="/assets/aistudio/d7711e1d-0779-4485-855d-d55eea5572c3_1a0deaff.png"
                    alt={BRAND.portraitAlt}
                    width={1122}
                    height={1402}
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    style={!prefersReduced ? { scale: portraitScale } : undefined}
                    className="w-full h-full object-cover object-top will-change-transform"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-deep-burgundy to-near-black">
                    <span className="font-display text-4xl tracking-wide text-warm-ivory">
                      {BRAND.owner}
                    </span>
                    <span className="mt-2 text-sm text-dusty-blush">{BRAND.name}</span>
                  </div>
                )}

                {/* Measured scrim for crisp bottom caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-near-black via-near-black/25 to-transparent"
                />

                {/* Selective glassmorphic caption bar */}
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.35, ease: EASE_CINEMATIC }}
                  className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-lg p-4 sm:p-5 flex flex-wrap items-end justify-between gap-3 border border-dusty-blush/20 glass-burgundy"
                >
                  <div>
                    <p className="text-lg font-medium tracking-tight text-warm-ivory">
                      {BRAND.owner}
                    </p>
                    <p className="text-xs sm:text-sm text-dusty-blush">
                      Founder · {BRAND.titleName}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs font-semibold tracking-[0.06em] uppercase text-soft-rose tabular-nums">
                      Shopify OS 2.0 · Custom Liquid
                    </p>
                    <p className="text-[11px] text-secondary-light">Akure, Nigeria · Global Remote</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
