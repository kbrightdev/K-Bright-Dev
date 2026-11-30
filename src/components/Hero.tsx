import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND } from '../data/portfolioData';

interface HeroProps {
  onStartProject: () => void;
}

export function Hero({ onStartProject }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#071028] via-[#050B19] to-[#03060D] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Masked architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-pattern [mask-image:radial-gradient(ellipse_80%_65%_at_55%_25%,black,transparent)]"
      />

      {/* Focused electric-blue lighting halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_78%_35%,rgba(37,99,235,0.20),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
          {/* Left Column: Oversized Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center gap-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#93C5FD]">
              <span>{BRAND.owner}</span>
              <span aria-hidden="true" className="w-6 h-px bg-[#3B82F6]" />
              <span className="text-[#D4E0FA]">{BRAND.role}</span>
            </div>

            <h1 className="text-[clamp(2.25rem,5.2vw,4.9rem)] font-extrabold tracking-[-0.04em] leading-[1.02] text-white">
              Building Professional Websites That{' '}
              <span className="text-[#3B82F6]">Move Businesses Forward.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-[1.125rem] leading-[1.68] text-[#A7B4D1]">
              K Bright Dev is the personal practice of Pelumi, an independent website developer based
              in Nigeria, building custom Shopify, WordPress, Squarespace, and e-commerce websites
              for businesses, startups, and growing brands worldwide.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={onStartProject}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_30px_-10px_rgba(37,99,235,0.65)]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#E6EEFF] bg-[#081229]/90 hover:bg-[#101F45] border border-[#1E3160] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="w-4 h-4 text-[#60A5FA]" />
              </a>
            </div>

            {/* Clean unboxed discipline summary line */}
            <div className="pt-4 border-t border-[#152242]/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#8CA0C9]">
              <span>Shopify &amp; E-commerce</span>
              <span aria-hidden="true" className="text-[#3B82F6]">
                ·
              </span>
              <span>WordPress &amp; Squarespace</span>
              <span aria-hidden="true" className="text-[#3B82F6]">
                ·
              </span>
              <span>Custom Web &amp; Speed Optimization</span>
            </div>
          </motion.div>

          {/* Right Column: Architectural Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full max-w-[460px] mx-auto lg:max-w-none lg:mx-0 rounded-2xl border border-[#1D305E] bg-[#071128] p-2.5 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)]">
              <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[540px] rounded-xl overflow-hidden bg-[#04070F]">
                {!imageError ? (
                  <img
                    src={BRAND.portraitImage}
                    alt={BRAND.portraitAlt}
                    width={900}
                    height={1200}
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0A142D] to-[#04070F]">
                    <span className="text-3xl font-extrabold tracking-tight text-white">
                      {BRAND.owner}
                    </span>
                    <span className="mt-2 text-sm text-[#9BA8C7]">{BRAND.name}</span>
                  </div>
                )}

                {/* Measured scrim for legible bottom caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03060D] via-[#03060D]/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-wrap items-end justify-between gap-3 border-t border-white/10 bg-[#040812]/70 backdrop-blur-sm">
                  <div>
                    <p className="text-base sm:text-lg font-bold tracking-tight text-white">
                      {BRAND.owner}
                    </p>
                    <p className="text-xs sm:text-sm text-[#B7C5E3]">
                      Founder · {BRAND.name}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-mono text-xs tabular-nums text-[#93C5FD]">
                      React · TypeScript
                    </p>
                    <p className="text-[11px] text-[#8CA0C9]">Full-Cycle Builds</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
