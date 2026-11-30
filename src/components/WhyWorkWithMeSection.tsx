import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS, WHY_WORK_WITH_ME } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function WhyWorkWithMeSection() {
  return (
    <section
      id="why-me"
      className="py-24 sm:py-28 bg-[#050A17] border-b border-[#111B36]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <SectionHeading
          index="04"
          eyebrow="Why Work With Me"
          title="Senior-level focus without agency overhead or rigid templates."
          description="Choosing an independent developer means direct accountability, cleaner codebases, and decisions aligned around your actual business goals."
        />

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_WORK_WITH_ME.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#152242]">
                  <span className="font-mono text-xs font-semibold text-[#60A5FA] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span aria-hidden="true" className="w-6 h-px bg-[#2563EB]/60" />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#A7B4D1]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Comparison Cards (Zero Horizontal Scroll) */}
        <div className="md:hidden space-y-4">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.criterion}
              className="rounded-2xl border border-[#192950] bg-[#060E21] p-5 space-y-3.5"
            >
              <h3 className="text-sm font-bold text-white pb-2.5 border-b border-[#152242]">
                {row.criterion}
              </h3>

              <div className="space-y-2.5 text-sm">
                <div className="rounded-xl bg-[#0C1D45]/80 border border-[#254488] px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#93C5FD]">
                    K BRIGHT DEV (Pelumi)
                  </p>
                  <p className="mt-1 flex items-start gap-2 text-white font-medium">
                    <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <span>{row.kBrightDev}</span>
                  </p>
                </div>

                <div className="px-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7D8FB5]">
                    Traditional Agency
                  </p>
                  <p className="mt-0.5 flex items-start gap-2 text-[#9BA8C7]">
                    <Minus className="w-4 h-4 text-[#52648B] shrink-0 mt-0.5" />
                    <span>{row.agency}</span>
                  </p>
                </div>

                <div className="px-1">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7D8FB5]">
                    Pre-Built Template
                  </p>
                  <p className="mt-0.5 flex items-start gap-2 text-[#9BA8C7]">
                    <Minus className="w-4 h-4 text-[#52648B] shrink-0 mt-0.5" />
                    <span>{row.template}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Comparison Matrix */}
        <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#192950] bg-[#060E21] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.75)]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#172548] text-xs font-semibold uppercase tracking-[0.1em] text-[#8CA0C9]">
                <th className="py-5 px-6">Decision Factor</th>
                <th className="py-5 px-6 text-white bg-[#0C1D45] border-t-2 border-t-[#3B82F6]">
                  K BRIGHT DEV (Pelumi)
                </th>
                <th className="py-5 px-6">Traditional Agency</th>
                <th className="py-5 px-6">Pre-Built Template</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14203F] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion}>
                  <th scope="row" className="py-4 px-6 font-semibold text-[#E2EAFF]">
                    {row.criterion}
                  </th>
                  <td className="py-4 px-6 bg-[#0C1D45]/70 text-white font-medium">
                    <span className="inline-flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                      <span>{row.kBrightDev}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#9BA8C7]">
                    <span className="inline-flex items-start gap-2.5">
                      <Minus className="w-4 h-4 text-[#52648B] shrink-0 mt-0.5" />
                      <span>{row.agency}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[#9BA8C7]">
                    <span className="inline-flex items-start gap-2.5">
                      <Minus className="w-4 h-4 text-[#52648B] shrink-0 mt-0.5" />
                      <span>{row.template}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
