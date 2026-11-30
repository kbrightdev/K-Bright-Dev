import { PROCESS_STEPS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="py-24 sm:py-28 bg-[#050A17] border-b border-[#111B36]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="06"
          eyebrow="Development Process"
          title="A predictable four-step build workflow from kickoff to launch."
          description="Clear checkpoints keep projects moving smoothly without guesswork or last-minute scope surprises."
        />

        <div className="relative">
          {/* Desktop step connector rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-10 right-10 h-px bg-gradient-to-r from-[#2563EB]/60 via-[#1E3160] to-[#2563EB]/60"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((phase) => (
              <article
                key={phase.step}
                className="flex flex-col justify-between rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#152242]">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#233B74] bg-[#0B1736] font-mono text-sm font-bold text-[#60A5FA] tabular-nums">
                      {phase.step}
                    </span>
                    <span className="text-xs text-[#8CA0C9]">{phase.durationPlaceholder}</span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-white">
                    {phase.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#A7B4D1]">
                    {phase.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#152242]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7D8FB5]">
                    Deliverable
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#E2EAFF]">{phase.output}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
