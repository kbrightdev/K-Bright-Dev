import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02050B]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#1E3160] bg-[#071024] p-5 sm:p-8 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#162344]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#60A5FA] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-[#52648B]">
                ·
              </span>
              <span className="font-mono tabular-nums text-[#9BA8C7]">{project.year}</span>
              <span aria-hidden="true" className="text-[#52648B]">
                ·
              </span>
              <span className="text-[#9BA8C7]">{project.clientPlaceholder}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 text-xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#1B2B52] bg-[#0A142D] text-[#D6E0F5] hover:text-white hover:border-[#3B82F6] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-[#18274B] bg-[#04070F] aspect-video">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#9BA8C7]">
              Overview
            </h4>
            <p className="text-base leading-relaxed text-[#D2DDF5]">{project.summary}</p>
            <p className="text-sm text-[#8CA0C9] pt-2 border-t border-[#14203F]">
              {project.resultPlaceholder}
            </p>
          </div>

          <div className="md:col-span-5 space-y-5">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#9BA8C7]">
                Deliverables
              </h4>
              <ul className="mt-3 space-y-2">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#E2EAFF]">
                    <Check className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#9BA8C7]">
                Stack
              </h4>
              <p className="mt-2 text-sm text-[#B8C4DF]">{project.stack.join(' · ')}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#162344] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs text-[#7D8FB5]">
            Sample showcase slot — replace with verified client URL when live.
          </span>
          <button
            type="button"
            onClick={() => {
              document.body.style.overflow = '';
              onClose();
              window.requestAnimationFrame(() => {
                onRequestSimilar(project.title);
              });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
          >
            <span>Request a Similar Build</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
