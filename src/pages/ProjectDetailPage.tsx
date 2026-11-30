import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { BRAND, SELECTED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';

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
    <div className="bg-[#03060D] py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <div className="space-y-6">
          {routeMeta ? (
            <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
          ) : null}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#60A5FA]">
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-[#42557D]">
              ·
            </span>
            <span className="font-mono tabular-nums text-[#9BA8C7]">{project.year}</span>
            <span aria-hidden="true" className="text-[#42557D]">
              ·
            </span>
            <span className="text-[#9BA8C7]">{project.clientPlaceholder}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white max-w-4xl">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg leading-[1.7] text-[#A7B4D1] max-w-3xl">
            {project.summary}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#1E3160] bg-[#04070F] aspect-video shadow-2xl">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1280}
            height={720}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-[#14203F] pt-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-bold text-white">Engineering & Implementation Notes</h2>
            <p className="text-base leading-relaxed text-[#D2DDF5]">
              {project.architectureNotes}
            </p>
            <p className="text-sm text-[#8CA0C9] pt-3 border-t border-[#152242]">
              {project.resultPlaceholder}
            </p>
            <p className="text-sm text-[#9BA8C7]">
              Developed by {BRAND.owner} ({BRAND.titleName}) — {BRAND.locationLine}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#172548] bg-[#071024] p-7 space-y-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#9BA8C7]">
                Key Deliverables
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#DCE5FA]">
                    <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#152242]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#9BA8C7]">
                Technologies
              </h2>
              <p className="mt-2 text-sm font-medium text-[#93C5FD]">
                {project.stack.join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onRequestSimilar(project.title)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              <span>Request a Similar Website</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <section
          aria-labelledby="more-projects-heading"
          className="border-t border-[#14203F] pt-12 space-y-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="more-projects-heading" className="text-xl font-bold text-white">
              More Selected Showcases
            </h2>
            <a
              href="/projects/"
              onClick={(e) => handleLink(e, '/projects/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((other) => (
              <a
                key={other.id}
                href={other.path}
                onClick={(e) => handleLink(e, other.path)}
                className="rounded-2xl border border-[#172548] bg-[#060E21] p-6 hover:border-[#2C4D91] transition-colors block"
              >
                <p className="text-xs font-medium text-[#60A5FA]">{other.category}</p>
                <h3 className="mt-2 text-lg font-bold text-white">{other.title}</h3>
                <p className="mt-2 text-sm text-[#9BA8C7] line-clamp-2">{other.summary}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
