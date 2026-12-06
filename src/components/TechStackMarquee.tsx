import { TECH_STACK_MARQUEE } from '../data/portfolioData';

export function TechStackMarquee() {
  const repeatedItems = [...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE];

  return (
    <section
      aria-label="Core Shopify and E-Commerce Technology Stack"
      className="relative border-b border-muted-rose/35 bg-gradient-to-r from-deep-burgundy via-dark-wine to-deep-burgundy py-4 sm:py-5 overflow-hidden marquee-wrapper"
    >
      {/* Edge gradient fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-deep-burgundy to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-deep-burgundy to-transparent z-10"
      />

      <div className="animate-marquee items-center">
        {repeatedItems.map((tech, idx) => (
          <div
            key={`${tech}-${idx}`}
            aria-hidden={idx >= TECH_STACK_MARQUEE.length ? true : undefined}
            className="inline-flex items-center shrink-0"
          >
            <span className="font-display text-xl sm:text-2xl tracking-[0.1em] text-warm-ivory px-4 sm:px-6 whitespace-nowrap">
              {tech}
            </span>
            <span
              aria-hidden="true"
              className="text-dusty-blush font-bold text-base select-none"
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
