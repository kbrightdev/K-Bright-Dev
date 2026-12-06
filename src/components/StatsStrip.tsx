import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ACHIEVEMENT_STATS, type StatItem } from '../data/portfolioData';
import { EASE_CINEMATIC } from './motion/MotionPrimitives';

interface CountUpStatCardProps {
  stat: StatItem;
  index: number;
  borderClasses: string;
}

function CountUpStatCard({ stat, index, borderClasses }: CountUpStatCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });
  const [displayNumber, setDisplayNumber] = useState<number>(
    prefersReduced ? stat.countTo : stat.countFrom
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplayNumber(stat.countTo);
      return;
    }

    if (!isInView) return;

    let frameId = 0;
    let startTimestamp: number | null = null;
    const durationMs = 1450;
    const from = stat.countFrom;
    const delta = stat.countTo - from;

    const tick = (timestamp: number) => {
      if (startTimestamp === null) {
        startTimestamp = timestamp;
      }

      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out for smooth deceleration at final benchmark
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(from + delta * eased);

      setDisplayNumber(nextValue);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplayNumber(stat.countTo);
      }
    };

    const delayTimeout = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(tick);
    }, index * 90);

    return () => {
      window.clearTimeout(delayTimeout);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isInView, prefersReduced, stat.countFrom, stat.countTo, index]);

  const formattedValue = `${displayNumber}${stat.countSuffix}`;

  return (
    <motion.div
      ref={cardRef}
      initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.48,
        delay: index * 0.08,
        ease: EASE_CINEMATIC,
      }}
      className={`group py-7 sm:py-8 lg:py-9 transition-colors duration-200 hover:bg-burgundy/40 ${borderClasses}`}
    >
      <p
        aria-label={stat.value}
        className="font-display text-4xl sm:text-5xl tracking-[0.04em] text-warm-ivory tabular-nums leading-none transition-transform duration-200 group-hover:translate-x-0.5"
      >
        {formattedValue}
      </p>
      <p className="mt-2.5 text-sm font-medium text-soft-rose">{stat.label}</p>
      <p className="mt-1 text-xs text-dusty-blush">{stat.placeholderNote}</p>
    </motion.div>
  );
}

export function StatsStrip() {
  return (
    <section
      aria-label="Achievement Statistics"
      className="relative border-y border-muted-rose/45 bg-gradient-to-r from-deep-burgundy via-dark-wine to-deep-burgundy text-warm-ivory overflow-hidden"
    >
      {/* Subtle glass sheen accent along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dusty-blush/40 to-transparent"
      />

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENT_STATS.map((stat, idx) => {
            const borderClasses = [
              idx < ACHIEVEMENT_STATS.length - 1 ? 'border-b border-muted-rose/35' : '',
              idx < 2 ? 'sm:border-b' : 'sm:border-b-0',
              idx % 2 === 1 ? 'sm:border-l sm:pl-7' : 'sm:pr-7',
              'lg:border-b-0 lg:px-7',
              idx === 0 ? 'lg:border-l-0 lg:pl-0' : 'lg:border-l',
              idx === ACHIEVEMENT_STATS.length - 1 ? 'lg:pr-0' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <CountUpStatCard
                key={stat.id}
                stat={stat}
                index={idx}
                borderClasses={borderClasses}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
