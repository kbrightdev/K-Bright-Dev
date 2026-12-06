import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import { EASE_CINEMATIC } from './motion/MotionPrimitives';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  const prefersReduced = useReducedMotion();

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

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-near-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-muted-rose/35 glass-card p-5 sm:p-8 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-subtle-border">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-dusty-blush flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="uppercase tracking-[0.08em]">{project.category}</span>
                  <span aria-hidden="true" className="text-muted-rose">
                    ·
                  </span>
                  <span className="tabular-nums text-secondary-light">{project.year}</span>
                  <span aria-hidden="true" className="text-muted-rose">
                    ·
                  </span>
                  <span className="font-normal text-secondary-light">
                    {project.clientPlaceholder}
                  </span>
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-medium tracking-tight text-warm-ivory"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                data-cursor-text="Close"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-subtle-border bg-elevated-surface text-secondary-light hover:text-warm-ivory hover:border-wine-red transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-subtle-border bg-near-black aspect-video">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                  Case Study Overview
                </h4>
                <p className="text-base leading-relaxed font-normal text-secondary-light">
                  {project.summary}
                </p>
                <p className="text-sm leading-relaxed text-secondary-light">
                  {project.architectureNotes}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-soft-rose pt-3 border-t border-subtle-border">
                  {project.metrics.join(' · ')}
                </p>
              </div>

              <div className="md:col-span-5 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                    Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-warm-ivory">
                        <Check className="w-4 h-4 text-dusty-blush shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                    Shopify Stack
                  </h4>
                  <p className="mt-2 text-sm font-medium text-soft-rose">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-subtle-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-muted-text">
                Shopify OS 2.0 Storefront by Pelumi Babalola · K Bright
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
                data-cursor-text="Contact"
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine rounded-lg transition-colors cursor-pointer"
              >
                <span>Build a Similar Storefront</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
