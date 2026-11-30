import { ACHIEVEMENT_STATS } from '../data/portfolioData';

export function StatsStrip() {
  return (
    <section
      aria-label="Achievement Statistics"
      className="border-y border-[#152242] bg-[#050B18]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENT_STATS.map((stat, idx) => {
            // Mobile: bottom border on all except last
            // Tablet (sm -> lg): 2x2 grid dividers
            // Desktop (lg+): horizontal row with left borders on items 2..4
            const borderClasses = [
              idx < ACHIEVEMENT_STATS.length - 1 ? 'border-b border-[#152242]' : '',
              idx < 2 ? 'sm:border-b' : 'sm:border-b-0',
              idx % 2 === 1 ? 'sm:border-l sm:pl-7' : 'sm:pr-7',
              'lg:border-b-0 lg:px-7',
              idx === 0 ? 'lg:border-l-0 lg:pl-0' : 'lg:border-l',
              idx === ACHIEVEMENT_STATS.length - 1 ? 'lg:pr-0' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div
                key={stat.id}
                className={`py-7 sm:py-8 lg:py-9 transition-colors hover:bg-[#071024]/55 ${borderClasses}`}
              >
                <p className="font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-2.5 text-sm font-medium text-[#D6E0F5]">{stat.label}</p>
                <p className="mt-1 text-xs text-[#6E7FA3]">{stat.placeholderNote}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
