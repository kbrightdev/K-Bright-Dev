import { useState } from 'react';
import { Maximize2, Play } from 'lucide-react';
import { SELECTED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { VideoShowcaseModal } from './VideoShowcaseModal';

interface VideoShowcaseMarqueeProps {
  onBookSimilar: (projectTitle: string) => void;
}

interface VideoCardProps {
  project: ProjectItem;
  isDuplicate?: boolean;
  onSelect: (project: ProjectItem) => void;
}

function VideoShowcaseCard({
  project,
  isDuplicate = false,
  onSelect,
}: VideoCardProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const hasVideoSource = Boolean(project.videoUrl) && !videoFailed;

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      tabIndex={isDuplicate ? -1 : 0}
      aria-label={`Inspect ${project.title} interactive video showcase`}
      data-cursor-text="Inspect"
      className="group relative w-[235px] sm:w-[265px] lg:w-[295px] shrink-0 mx-2 sm:mx-2.5 text-left rounded-xl border border-subtle-border hover:border-wine-red glass-card overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:-translate-y-0.5 shadow-[0_16px_36px_-20px_rgba(0,0,0,0.9)] hover:shadow-[0_22px_48px_-16px_rgba(116,1,23,0.48)] cursor-pointer"
    >
      {/* Compact HTML5 Video / Animated Storefront Mockup Card with Overlaid Title */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-near-black">
        {hasVideoSource ? (
          <video
            autoPlay
            loop
            muted
            playsInline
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
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover animate-mockup-pan transition-transform duration-500 group-hover:scale-105"
            />
          </>
        )}

        {/* Rich bottom scrim so website name & title stay crisp on every card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-near-black/95 via-near-black/45 to-transparent"
        />

        {/* Hover "Click to Inspect" Badge */}
        <div className="pointer-events-none absolute inset-0 pb-8 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 bg-near-black/35 backdrop-blur-[2px]">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-dusty-blush/50 glass-burgundy px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-warm-ivory shadow-lg">
            <Play className="w-3 h-3 fill-warm-ivory text-warm-ivory" />
            <span>Click to Inspect</span>
          </span>
        </div>

        {/* Website Name, Category Title & Expand Icon Overlaid on Card */}
        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5 flex items-end justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-dusty-blush truncate leading-tight">
              {project.marqueeCategory}
            </p>
            <h3 className="mt-0.5 text-sm sm:text-[15px] font-semibold tracking-tight text-warm-ivory truncate leading-snug group-hover:text-soft-rose transition-colors">
              {project.title}
            </h3>
          </div>

          <div
            aria-hidden="true"
            className="w-7 h-7 rounded-md border border-muted-rose/45 bg-near-black/80 backdrop-blur-md flex items-center justify-center text-soft-rose group-hover:bg-wine-red group-hover:border-dusty-blush/60 group-hover:text-warm-ivory transition-colors shrink-0"
          >
            <Maximize2 className="w-3 h-3" />
          </div>
        </div>
      </div>
    </button>
  );
}

export function VideoShowcaseMarquee({ onBookSimilar }: VideoShowcaseMarqueeProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const topRowItems = [...SELECTED_PROJECTS, ...SELECTED_PROJECTS];
  const rotatedBottomBase = [
    ...SELECTED_PROJECTS.slice(3),
    ...SELECTED_PROJECTS.slice(0, 3),
  ];
  const bottomRowItems = [...rotatedBottomBase, ...rotatedBottomBase];

  return (
    <section
      id="video-showcase"
      aria-label="Shopify Storefront Video Previews"
      className="relative py-9 sm:py-12 bg-near-black border-b border-subtle-border overflow-hidden"
    >
      {/* Subtle top header strip */}
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-dusty-blush">
          Live Shopify Storefront Showcases
        </p>
        <p className="text-xs text-muted-text">
          Hover any preview to pause · Click to inspect metrics &amp; breakdown
        </p>
      </div>

      {/* Edge gradient fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-near-black to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-near-black to-transparent z-10"
      />

      {/* Dual-Row Directional Marquee */}
      <div className="space-y-4">
        {/* Top Row: Scrolling Left */}
        <div className="video-marquee-row overflow-hidden py-1.5">
          <div className="animate-marquee-left items-stretch">
            {topRowItems.map((project, idx) => (
              <div
                key={`top-${project.id}-${idx}`}
                aria-hidden={idx >= SELECTED_PROJECTS.length ? true : undefined}
              >
                <VideoShowcaseCard
                  project={project}
                  isDuplicate={idx >= SELECTED_PROJECTS.length}
                  onSelect={setSelectedProject}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Scrolling Right */}
        <div className="video-marquee-row overflow-hidden py-1.5">
          <div className="animate-marquee-right items-stretch">
            {bottomRowItems.map((project, idx) => (
              <div
                key={`bottom-${project.id}-${idx}`}
                aria-hidden={idx >= rotatedBottomBase.length ? true : undefined}
              >
                <VideoShowcaseCard
                  project={project}
                  isDuplicate={idx >= rotatedBottomBase.length}
                  onSelect={setSelectedProject}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <VideoShowcaseModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBookSimilar={onBookSimilar}
      />
    </section>
  );
}
