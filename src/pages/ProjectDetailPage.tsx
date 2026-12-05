import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { BRAND, SELECTED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  KineticHeadline,
  MagneticWrapper,
  RevealBlock,
  ScrollZoomFrame,
} from '../components/motion/MotionPrimitives';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigate: (path: string) => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectDetailPage({
  project,
  onNavigate,
  onRequestSimilar,
}: ProjectDetailPageProps) {
  const routeMeta = SEO_ROUTES[project.path];
  const otherProjects = SELECTED_PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-near-black py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <div className="space-y-6">
          {routeMeta ? (
            <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
          ) : null}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-dusty-blush">
            <span className="uppercase tracking-[0.08em]">{project.category}</span>
            <span aria-hidden="true" className="text-muted-rose">
              ·
            </span>
            <span className="tabular-nums text-secondary-light">{project.year}</span>
            <span aria-hidden="true" className="text-muted-rose">
              ·
            </span>
            <span className="font-normal text-secondary-light">{project.clientPlaceholder}</span>
          </div>

          <KineticHeadline
            as="h1"
            immediate={true}
            className="font-display text-[2.75rem] sm:text-[3.75rem] lg:text-[4.35rem] tracking-[0.02em] leading-[0.98] text-warm-ivory max-w-4xl"
            segments={[{ text: project.title }]}
          />

          <RevealBlock immediate={true} delay={0.14} yOffset={12}>
            <p className="text-base leading-[1.7] font-normal text-secondary-light max-w-3xl">
              {project.summary}
            </p>
          </RevealBlock>
        </div>

        <ScrollZoomFrame>
          <div className="overflow-hidden rounded-xl border border-muted-rose/35 glass-card aspect-video shadow-2xl">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1280}
              height={720}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </ScrollZoomFrame>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-subtle-border pt-12">
          <RevealBlock className="lg:col-span-7 space-y-5">
            <h2 className="font-sans font-extrabold text-[1.625rem] sm:text-[1.875rem] tracking-[-0.02em] text-warm-ivory">
              Engineering &amp; Implementation Notes
            </h2>
            <p className="text-base leading-relaxed font-normal text-secondary-light">
              {project.architectureNotes}
            </p>
            <p className="text-sm text-muted-text pt-3 border-t border-subtle-border">
              {project.resultPlaceholder}
            </p>
            <p className="text-sm font-medium text-soft-rose">
              Developed by {BRAND.owner} ({BRAND.titleName}) — {BRAND.locationLine}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-5">
            <div className="rounded-xl border border-muted-rose/35 glass-burgundy p-7 space-y-6">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                  Key Deliverables
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-warm-ivory">
                      <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-muted-rose/35">
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                  Technologies
                </h2>
                <p className="mt-2 text-sm font-medium text-soft-rose">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <MagneticWrapper strength={0.18}>
                <button
                  type="button"
                  onClick={() => onRequestSimilar(project.title)}
                  data-cursor-text="Contact"
                  className="btn-sheen group w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-burgundy border border-dusty-blush/30 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request a Similar Website</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </MagneticWrapper>
            </div>
          </RevealBlock>
        </div>

        <section
          aria-labelledby="more-projects-heading"
          className="border-t border-subtle-border pt-12 space-y-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="more-projects-heading" className="text-2xl font-medium text-warm-ivory">
              More Selected Showcases
            </h2>
            <a
              href="/projects/"
              onClick={(e) => handleLink(e, '/projects/')}
              data-cursor-text="Projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((other, idx) => (
              <RevealBlock key={other.id} delay={idx * 0.08}>
                <a
                  href={other.path}
                  onClick={(e) => handleLink(e, other.path)}
                  data-cursor-text="Details"
                  className="rounded-xl border border-subtle-border glass-card p-6 hover:border-muted-rose transition-colors block"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-dusty-blush">
                    {other.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium text-warm-ivory">{other.title}</h3>
                  <p className="mt-2 text-sm text-secondary-light line-clamp-2">{other.summary}</p>
                </a>
              </RevealBlock>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
