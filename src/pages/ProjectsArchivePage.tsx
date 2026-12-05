import type { MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND, SELECTED_PROJECTS } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  KineticHeadline,
  RevealBlock,
  TiltSpotlightCard,
} from '../components/motion/MotionPrimitives';

interface ProjectsArchivePageProps {
  onNavigate: (path: string) => void;
}

export function ProjectsArchivePage({ onNavigate }: ProjectsArchivePageProps) {
  const routeMeta = SEO_ROUTES['/projects/'];

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="relative overflow-hidden bg-near-black py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(116,1,23,0.18)_0%,transparent_70%)] blur-3xl animate-aura-drift"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <div className="space-y-5 max-w-3xl">
          <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-dusty-blush">
            Portfolio · {BRAND.titleName}
          </p>
          <KineticHeadline
            as="h1"
            immediate={true}
            className="font-display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.35rem] tracking-[0.02em] leading-[0.98] text-warm-ivory"
            segments={[{ text: routeMeta.h1 }]}
          />
          <RevealBlock immediate={true} delay={0.14} yOffset={12}>
            <p className="text-base leading-[1.7] font-normal text-secondary-light">
              Explore project showcases developed by Pelumi, an independent website developer based in
              Nigeria serving businesses worldwide. Click any showcase to view its dedicated case
              study URL and technical deliverables.
            </p>
          </RevealBlock>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SELECTED_PROJECTS.map((project, idx) => (
            <RevealBlock key={project.id} delay={idx * 0.08} className="h-full">
              <TiltSpotlightCard
                spotlightColor="rgba(116, 1, 23, 0.2)"
                tiltMax={2.4}
                className="rounded-xl border border-subtle-border hover:border-muted-rose/65 glass-card overflow-hidden transition-colors"
              >
                <div>
                  <a
                    href={project.path}
                    onClick={(e) => handleLink(e, project.path)}
                    data-cursor-text="View"
                    className="group block aspect-video bg-elevated-surface overflow-hidden border-b border-subtle-border"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1280}
                      height={720}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </a>

                  <div className="p-7 space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-dusty-blush">
                      {project.category}
                      <span aria-hidden="true" className="mx-2 text-muted-rose">
                        ·
                      </span>
                      <span className="tabular-nums text-secondary-light">{project.year}</span>
                    </p>

                    {/* Montserrat Medium 500 — 24px */}
                    <h2 className="text-2xl font-medium tracking-tight text-warm-ivory">
                      <a
                        href={project.path}
                        onClick={(e) => handleLink(e, project.path)}
                        data-cursor-text="Details"
                        className="hover:text-dusty-blush transition-colors"
                      >
                        {project.title}
                      </a>
                    </h2>

                    <p className="text-base leading-relaxed font-normal text-secondary-light">
                      {project.summary}
                    </p>

                    <ul className="space-y-2 pt-2">
                      {project.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-warm-ivory">
                          <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 py-5 border-t border-subtle-border bg-elevated-surface/55 flex items-center justify-between gap-4">
                  <span className="text-xs text-muted-text truncate">{project.clientPlaceholder}</span>
                  <a
                    href={project.path}
                    onClick={(e) => handleLink(e, project.path)}
                    data-cursor-text="Details"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </TiltSpotlightCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </div>
  );
}
