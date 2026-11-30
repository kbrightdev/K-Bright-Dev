import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Check, Maximize2 } from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  onRequestSimilar: (projectTitle: string) => void;
  onNavigate?: (path: string) => void;
}

export function ProjectsSection({ onRequestSimilar, onNavigate }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleRouteLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section id="projects" className="py-24 sm:py-28 bg-[#03060D] border-b border-[#111B36]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            index="03"
            eyebrow="Selected Projects"
            title="Alternating showcase of web interfaces and digital platforms."
            description="Each showcase below demonstrates layout discipline, clean front-end architecture, and responsive presentation. Client metrics and live URLs are clearly marked placeholders ready for verified case study data."
          />

          <a
            href="/projects/"
            onClick={(e) => handleRouteLink(e, '/projects/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="space-y-10 lg:space-y-12">
          {SELECTED_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            const hasImageError = failedImages[project.id];

            return (
              <article
                key={project.id}
                className="rounded-2xl lg:rounded-3xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#050B18] p-4 sm:p-7 lg:p-10 shadow-[0_28px_64px_-32px_rgba(0,0,0,0.8)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center">
                  {/* Browser Showcase Visual Frame */}
                  <div
                    className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="group relative block w-full overflow-hidden rounded-xl lg:rounded-2xl border border-[#213566] bg-[#04070F] text-left cursor-pointer shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)]"
                      aria-label={`Inspect ${project.title} preview`}
                    >
                      <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-2.5 border-b border-[#162344] bg-[#070F22]">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#24365E]" />
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#24365E]" />
                          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#24365E]" />
                        </div>
                        <span className="font-mono text-[11px] text-[#7D8FB5] truncate min-w-0 flex-1 text-center">
                          {project.clientPlaceholder}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#93C5FD] group-hover:text-white transition-colors shrink-0">
                          <span>Inspect</span>
                          <Maximize2 className="w-3 h-3" />
                        </span>
                      </div>

                      <div className="aspect-video w-full overflow-hidden bg-[#04070F]">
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
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0A142D] to-[#04070F]">
                            <p className="text-lg font-bold text-white">{project.title}</p>
                            <p className="mt-1 text-sm text-[#8CA0C9]">{project.category}</p>
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Narrative & Deliverables */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-center ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#60A5FA]">
                      <span className="font-mono tabular-nums text-[#8CA0C9]">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true" className="text-[#3C507A]">
                        ·
                      </span>
                      <span className="uppercase tracking-[0.08em]">{project.category}</span>
                      <span aria-hidden="true" className="text-[#3C507A]">
                        ·
                      </span>
                      <span className="font-mono tabular-nums text-[#9BA8C7]">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-2xl sm:text-[1.85rem] font-bold tracking-[-0.02em] leading-[1.18] text-white">
                      <a
                        href={project.path}
                        onClick={(e) => handleRouteLink(e, project.path)}
                        className="hover:text-[#93C5FD] transition-colors"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-base leading-[1.68] text-[#A7B4D1]">
                      {project.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#162344] pt-5">
                      {project.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm text-[#DCE5FA]"
                        >
                          <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-[#162344] space-y-1.5">
                      <p className="text-xs font-medium text-[#93C5FD]">
                        {project.stack.join(' · ')}
                      </p>
                      <p className="text-xs text-[#7D8FB5]">{project.resultPlaceholder}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <a
                        href={project.path}
                        onClick={(e) => handleRouteLink(e, project.path)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0C193B] hover:bg-[#142758] border border-[#22386E] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>View Case Details</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onRequestSimilar(project.title)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Build Similar</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestSimilar={onRequestSimilar}
      />
    </section>
  );
}
