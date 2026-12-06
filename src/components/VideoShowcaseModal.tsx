import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Play, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND, type ProjectItem } from '../data/portfolioData';
import { EASE_CINEMATIC } from './motion/MotionPrimitives';

interface VideoShowcaseModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookSimilar: (projectTitle: string) => void;
}

export function VideoShowcaseModal({
  project,
  onClose,
  onBookSimilar,
}: VideoShowcaseModalProps) {
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [project?.id]);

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

  const hasVideoSource = Boolean(project?.videoUrl) && !videoFailed;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-showcase-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-near-black/88 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-muted-rose/40 glass-card p-5 sm:p-8 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-subtle-border">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-dusty-blush">
                  {project.marqueeCategory}
                </p>
                <h3
                  id="video-showcase-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-warm-ivory"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project video modal"
                data-cursor-text="Close"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-subtle-border bg-elevated-surface text-secondary-light hover:text-warm-ivory hover:border-wine-red transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Full Video Preview Container */}
            <div className="mt-6 relative overflow-hidden rounded-xl border border-subtle-border bg-near-black aspect-video">
              {hasVideoSource ? (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  poster={project.image}
                  onError={() => setVideoFailed(true)}
                  className="w-full h-full object-cover"
                >
                  <source src={project.videoUrl} type="video/mp4" />
                </video>
              ) : (
                <>
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={project.image}
                    aria-hidden="true"
                    className="sr-only"
                  />
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1280}
                    height={720}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover animate-mockup-pan"
                  />
                </>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-near-black/65 via-transparent to-transparent"
              />

              <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 inline-flex items-center gap-2 rounded-lg bg-near-black/80 border border-muted-rose/35 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-soft-rose backdrop-blur-md">
                <Play className="w-3 h-3 fill-dusty-blush text-dusty-blush" />
                <span>{hasVideoSource ? 'Live Video Walkthrough' : 'Animated Storefront Preview'}</span>
              </div>
            </div>

            {/* Breakdown, Conversion Metrics & Tech Stack */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-7 space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
                  What This Website Entails
                </h4>
                <p className="text-base leading-relaxed font-normal text-warm-ivory">
                  {project.modalOverview}
                </p>

                <div className="pt-4 border-t border-subtle-border space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
                    Key Conversion Metrics
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric}
                        className="rounded-lg border border-muted-rose/35 glass-burgundy px-3.5 py-3 text-xs font-semibold text-warm-ivory leading-snug"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 space-y-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
                    Key Deliverables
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

                <div className="pt-4 border-t border-subtle-border">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-dusty-blush">
                    Tech Stack
                  </h4>
                  <p className="mt-2 text-sm font-medium text-soft-rose">
                    {project.stack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Action Buttons: Behance + Book Similar Store */}
            <div className="mt-8 pt-6 border-t border-subtle-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href={BRAND.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="Behance"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-warm-ivory bg-elevated-surface hover:bg-burgundy border border-subtle-border hover:border-muted-rose rounded-lg transition-colors"
              >
                <span>View on Behance</span>
                <ArrowUpRight className="w-4 h-4 text-dusty-blush" />
              </a>

              <button
                type="button"
                onClick={() => {
                  document.body.style.overflow = '';
                  onClose();
                  window.requestAnimationFrame(() => {
                    onBookSimilar(project.title);
                  });
                }}
                data-cursor-text="Book"
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-warm-ivory bg-wine-red hover:bg-dark-wine border border-muted-rose/40 rounded-lg transition-colors cursor-pointer shadow-[0_12px_28px_-14px_rgba(116,1,23,0.75)]"
              >
                <span>Book a Similar Store</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
