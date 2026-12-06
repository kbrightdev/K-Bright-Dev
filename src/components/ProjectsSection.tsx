import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Check, Maximize2 } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {
  CASE_STUDY_FILTERS,
  SELECTED_PROJECTS,
  type CaseStudyFilterCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ProjectModal } from './ProjectModal';
import {
  EASE_CINEMATIC,
  ScrollZoomFrame,
  TiltSpotlightCard,
} from './motion/MotionPrimitives';

interface ProjectsSectionProps {
  onRequestSimilar: (projectTitle: string) => void;
  onNavigate?: (path: string) => void;
}

interface ChapterTriggerCardProps {
  project: ProjectItem;
  index: number;
  isActive: boolean;
  onActivate: (index: number) => void;
  onRouteLink: (event: MouseEvent<HTMLAnchorElement>, path: string) => void;
}

function ChapterTriggerCard({
  project,
  index,
  isActive,
  onActivate,
  onRouteLink,
}: ChapterTriggerCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inCenterBand = useInView(cardRef, { margin: '-40% 0px -40% 0px' });

  useEffect(() => {
    if (inCenterBand) {
      onActivate(index);
    }
  }, [inCenterBand, index, onActivate]);

  return (
    <div
      ref={cardRef}
      onClick={() => onActivate(index)}
      onMouseEnter={() => onActivate(index)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onActivate(index);
        }
      }}
      aria-current={isActive ? 'true' : undefined}
      data-cursor-text={isActive ? 'View' : 'Preview'}
      className={`group rounded-xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
        isActive
          ? 'glass-burgundy border-wine-red shadow-[0_24px_56px_-26px_rgba(116,1,23,0.55)]'
          : 'glass-card border-subtle-border opacity-75 hover:opacity-100 hover:border-muted-rose/60'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-dusty-blush">
          <span className="font-display text-xl tracking-[0.04em] tabular-nums text-soft-rose leading-none">
            0{index + 1}
          </span>
          <span aria-hidden="true" className="text-muted-rose">
            ·
          </span>
          <span className="uppercase tracking-[0.08em]">{project.category}</span>
          <span aria-hidden="true" className="text-muted-rose">
            ·
          </span>
          <span className="tabular-nums text-secondary-light">{project.year}</span>
        </div>

        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
            isActive ? 'text-soft-rose' : 'text-muted-text'
          }`}
        >
          {isActive ? 'Focused' : 'Select'}
        </span>
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight leading-snug text-warm-ivory">
        <a
          href={project.path}
          onClick={(e) => {
            e.stopPropagation();
            onRouteLink(e, project.path);
          }}
          className="hover:text-dusty-blush transition-colors"
        >
          {project.title}
        </a>
      </h3>

      <p className="mt-2.5 text-sm leading-[1.65] text-secondary-light">
        {project.summary}
      </p>

      <div className="mt-4 pt-3.5 border-t border-muted-rose/25 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-soft-rose truncate">
          {project.metrics.join(' · ')}
        </span>
        <a
          href={project.path}
          onClick={(e) => {
            e.stopPropagation();
            onRouteLink(e, project.path);
          }}
          data-cursor-text="Details"
          className="inline-flex items-center gap-1 text-xs font-semibold text-dusty-blush hover:text-warm-ivory shrink-0"
        >
          <span>Case Study</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export function ProjectsSection({ onRequestSimilar, onNavigate }: ProjectsSectionProps) {
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<CaseStudyFilterCategory>('ALL');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return SELECTED_PROJECTS;
    return SELECTED_PROJECTS.filter((project) => project.filterCategory === activeFilter);
  }, [activeFilter]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));
  const currentProject = filteredProjects[safeActiveIndex] ?? filteredProjects[0];

  const handleFilterChange = (category: CaseStudyFilterCategory) => {
    setActiveFilter(category);
    setActiveIndex(0);
  };

  const handleRouteLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 bg-near-black border-b border-subtle-border overflow-x-clip"
    >
      {/* Restrained atmospheric depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(89,1,16,0.16)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            index="03"
            eyebrow="Selected Case Studies"
            title="Shopify Stores Built To Make An Impact."
            description="Inspect six conversion-focused Shopify OS 2.0 storefronts, custom Liquid portals, and DTC brand launches engineered by Pelumi Babalola at K Bright."
          />

          <a
            href="/projects/"
            onClick={(e) => handleRouteLink(e, '/projects/')}
            data-cursor-text="Projects"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-wine-red"
          >
            <span>View All Case Studies</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Shopify case studies by niche"
          className="flex flex-wrap items-center gap-2.5 pb-2"
        >
          {CASE_STUDY_FILTERS.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(category)}
                data-cursor-text="Filter"
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-wine-red text-warm-ivory border-muted-rose/50 shadow-[0_10px_24px_-12px_rgba(116,1,23,0.75)]'
                    : 'glass-card text-secondary-light border-subtle-border hover:border-muted-rose/50 hover:text-warm-ivory'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* DESKTOP: Pinned Sticky Showcase Stage + Scroll-Driven Chapters */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
          {/* Left Sticky Pinned Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <ScrollZoomFrame>
              <TiltSpotlightCard
                spotlightColor="rgba(116, 1, 23, 0.22)"
                tiltMax={2.2}
                className="rounded-xl border border-muted-rose/35 glass-card p-5 shadow-[0_32px_72px_-30px_rgba(0,0,0,0.94)]"
              >
                {/* Interactive Chapter Switcher Header */}
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-subtle-border">
                  <div className="flex items-center gap-1.5 bg-near-black/75 p-1 rounded-lg border border-subtle-border">
                    {filteredProjects.map((proj, idx) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        data-cursor-text="Preview"
                        className={`px-3 py-1.5 text-xs font-semibold tabular-nums rounded-md transition-colors cursor-pointer ${
                          safeActiveIndex === idx
                            ? 'bg-wine-red text-warm-ivory shadow-sm'
                            : 'text-muted-text hover:text-warm-ivory'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>

                  <span className="text-xs font-medium text-muted-text truncate">
                    {currentProject.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => setModalProject(currentProject)}
                    data-cursor-text="View"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-dusty-blush hover:text-warm-ivory border border-subtle-border hover:border-muted-rose rounded-md transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Inspect</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Animated Project Visual Frame */}
                <button
                  type="button"
                  onClick={() => setModalProject(currentProject)}
                  aria-label={`Inspect ${currentProject.title} fullscreen preview`}
                  data-cursor-text="View"
                  className="group relative mt-4 block w-full overflow-hidden rounded-xl border border-subtle-border bg-near-black text-left cursor-pointer"
                >
                  <div className="aspect-video w-full overflow-hidden bg-near-black relative">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentProject.id}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, scale: 1.035 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0, scale: 0.985 }}
                        transition={{ duration: 0.36, ease: EASE_CINEMATIC }}
                        className="w-full h-full"
                      >
                        {!failedImages[currentProject.id] ? (
                          <img
                            src={currentProject.image}
                            alt={currentProject.imageAlt}
                            width={1280}
                            height={720}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [currentProject.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-deep-burgundy to-near-black">
                            <p className="text-lg font-medium text-warm-ivory">
                              {currentProject.title}
                            </p>
                            <p className="mt-1 text-sm text-dusty-blush">
                              {currentProject.category}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-near-black/70 via-transparent to-transparent"
                    />
                  </div>
                </button>

                {/* Active Project Metrics, Deliverables & Actions */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_CINEMATIC }}
                    className="mt-5 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-medium tracking-tight text-warm-ivory">
                          {currentProject.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-soft-rose">
                          {currentProject.metrics.join(' · ')}
                        </p>
                      </div>
                      <span className="font-display text-2xl tracking-[0.04em] text-dusty-blush tabular-nums shrink-0">
                        0{safeActiveIndex + 1} / 0{filteredProjects.length}
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-subtle-border">
                      {currentProject.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2 text-sm text-warm-ivory"
                        >
                          <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-0.5" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-subtle-border flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <a
                          href={currentProject.path}
                          onClick={(e) => handleRouteLink(e, currentProject.path)}
                          data-cursor-text="Details"
                          className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>View Case Details</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => onRequestSimilar(currentProject.title)}
                          data-cursor-text="Contact"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Build Similar</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>

                      <span className="text-xs font-medium text-soft-rose">
                        {currentProject.stack.slice(0, 2).join(' · ')}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </TiltSpotlightCard>
            </ScrollZoomFrame>
          </div>

          {/* Right Scroll-Driven Chapter Cards */}
          <div className="lg:col-span-5 space-y-5 pb-8">
            {filteredProjects.map((project, index) => (
              <ChapterTriggerCard
                key={project.id}
                project={project}
                index={index}
                isActive={safeActiveIndex === index}
                onActivate={setActiveIndex}
                onRouteLink={handleRouteLink}
              />
            ))}
          </div>
        </div>

        {/* MOBILE & TABLET: Lightweight Responsive Alternating Showcase */}
        <div className="lg:hidden space-y-8">
          {filteredProjects.map((project, index) => {
            const hasImageError = failedImages[project.id];

            return (
              <ScrollZoomFrame key={project.id}>
                <article className="rounded-xl border border-subtle-border glass-card p-4 sm:p-7 shadow-[0_24px_56px_-28px_rgba(0,0,0,0.85)]">
                  <div className="space-y-6">
                    <button
                      type="button"
                      onClick={() => setModalProject(project)}
                      data-cursor-text="View"
                      className="group relative block w-full overflow-hidden rounded-xl border border-subtle-border hover:border-muted-rose bg-elevated-surface text-left cursor-pointer transition-colors"
                      aria-label={`Inspect ${project.title} preview`}
                    >
                      <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-b border-subtle-border bg-elevated-surface">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-muted-rose/65" />
                          <span className="w-2 h-2 rounded-full bg-muted-rose/65" />
                          <span className="w-2 h-2 rounded-full bg-muted-rose/65" />
                        </div>
                        <span className="text-[11px] font-medium text-muted-text truncate min-w-0 flex-1 text-center">
                          {project.clientPlaceholder}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-dusty-blush shrink-0">
                          <span>Inspect</span>
                          <Maximize2 className="w-3 h-3" />
                        </span>
                      </div>

                      <div className="aspect-video w-full overflow-hidden bg-near-black">
                        {!hasImageError ? (
                          <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={1280}
                            height={720}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-deep-burgundy to-near-black">
                            <p className="text-lg font-medium text-warm-ivory">{project.title}</p>
                            <p className="mt-1 text-sm text-dusty-blush">{project.category}</p>
                          </div>
                        )}
                      </div>
                    </button>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-dusty-blush">
                        <span className="font-display text-lg tracking-[0.04em] tabular-nums text-soft-rose leading-none">
                          0{index + 1}
                        </span>
                        <span aria-hidden="true" className="text-muted-rose">
                          ·
                        </span>
                        <span className="uppercase tracking-[0.08em]">{project.category}</span>
                        <span aria-hidden="true" className="text-muted-rose">
                          ·
                        </span>
                        <span className="tabular-nums text-secondary-light">{project.year}</span>
                      </div>

                      <h3 className="mt-3 text-2xl font-medium tracking-tight leading-[1.25] text-warm-ivory">
                        <a
                          href={project.path}
                          onClick={(e) => handleRouteLink(e, project.path)}
                          className="hover:text-dusty-blush transition-colors"
                        >
                          {project.title}
                        </a>
                      </h3>

                      <p className="mt-3 text-base leading-[1.68] font-normal text-secondary-light">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-subtle-border pt-4">
                        {project.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="flex items-start gap-2.5 text-sm text-warm-ivory"
                          >
                            <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-1" />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-4 border-t border-subtle-border space-y-1">
                        <p className="text-xs font-medium text-soft-rose">
                          {project.metrics.join(' · ')}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <a
                          href={project.path}
                          onClick={(e) => handleRouteLink(e, project.path)}
                          data-cursor-text="Details"
                          className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>View Case Details</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => onRequestSimilar(project.title)}
                          data-cursor-text="Contact"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-dusty-blush hover:text-warm-ivory transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Build Similar</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollZoomFrame>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={modalProject}
        onClose={() => setModalProject(null)}
        onRequestSimilar={onRequestSimilar}
      />
    </section>
  );
}
