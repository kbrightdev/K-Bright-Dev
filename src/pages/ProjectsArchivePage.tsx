import type { MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { BRAND, SELECTED_PROJECTS } from '../data/portfolioData';
import { SEO_ROUTES } from '../data/seoRoutes';
import { Breadcrumbs } from '../components/Breadcrumbs';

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
    <div className="bg-[#03060D] py-14 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 space-y-14">
        <div className="space-y-5 max-w-3xl">
          <Breadcrumbs items={routeMeta.breadcrumbs} onNavigate={onNavigate} />
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-[#60A5FA]">
            Portfolio · {BRAND.titleName}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
            {routeMeta.h1}
          </h1>
          <p className="text-base sm:text-lg leading-[1.7] text-[#A7B4D1]">
            Explore project showcases developed by Pelumi, an independent website developer based in
            Nigeria serving businesses worldwide. Click any showcase to view its dedicated case
            study URL and technical deliverables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SELECTED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-[#172548] bg-gradient-to-b from-[#081229] to-[#060D1E] overflow-hidden"
            >
              <div>
                <a
                  href={project.path}
                  onClick={(e) => handleLink(e, project.path)}
                  className="block aspect-video bg-[#04070F] overflow-hidden border-b border-[#152242]"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </a>

                <div className="p-7 space-y-4">
                  <p className="text-xs font-medium text-[#60A5FA]">
                    {project.category}
                    <span aria-hidden="true" className="mx-2 text-[#42557D]">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#9BA8C7]">{project.year}</span>
                  </p>

                  <h2 className="text-2xl font-bold tracking-tight text-white">
                    <a
                      href={project.path}
                      onClick={(e) => handleLink(e, project.path)}
                      className="hover:text-[#93C5FD] transition-colors"
                    >
                      {project.title}
                    </a>
                  </h2>

                  <p className="text-sm leading-relaxed text-[#A7B4D1]">{project.summary}</p>

                  <ul className="space-y-2 pt-2">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#DCE5FA]">
                        <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-7 py-5 border-t border-[#152242] flex items-center justify-between gap-4">
                <span className="text-xs text-[#7D8FB5] truncate">{project.clientPlaceholder}</span>
                <a
                  href={project.path}
                  onClick={(e) => handleLink(e, project.path)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#93C5FD] hover:text-white transition-colors shrink-0"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
