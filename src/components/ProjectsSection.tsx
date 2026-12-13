import { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Maximize2,
  Play,
  Terminal,
  Lock,
} from 'lucide-react';
import { PROJECTS, ProjectItem, ProjectScreenshot } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenLightbox: (shots: ProjectScreenshot[], index: number) => void;
}

export function ProjectsSection({
  onSelectProject,
  onOpenLightbox,
}: ProjectsSectionProps) {
  const trackRail = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);
  const shots = trackRail.screenshots ?? [];
  const [shotIndex, setShotIndex] = useState(0);
  const [brokenShots, setBrokenShots] = useState<Record<number, boolean>>({});

  const goPrev = () => {
    setShotIndex((prev) => (prev === 0 ? shots.length - 1 : prev - 1));
  };

  const goNext = () => {
    setShotIndex((prev) => (prev === shots.length - 1 ? 0 : prev + 1));
  };

  const currentShot = shots[shotIndex];

  return (
    <div id="projects" className="lg:col-span-8 bg-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
      <div>
        {/* Section Header matching Reference */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-black">
              FEATURED PROJECTS
            </h2>
            <p className="font-mono text-xs text-black/70 mt-1">
              TrackRail is the primary showcase · Click any screenshot to inspect full view
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous TrackRail screenshot"
              className="brutal-btn flex items-center justify-center w-10 h-10 bg-[#FF7BA5] text-black hover:bg-[#ff6696] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next TrackRail screenshot"
              className="brutal-btn flex items-center justify-center w-10 h-10 bg-[#FF7BA5] text-black hover:bg-[#ff6696] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* PRIMARY FEATURED PROJECT — TRACKRAIL */}
        <article className="brutal-card bg-white mb-7 overflow-hidden">
          {/* Pink Frame around Genuine Screenshot Gallery */}
          <div className="bg-[#FF7BA5] p-3.5 sm:p-5 border-b-[3px] border-black">
            <div className="relative bg-white border-[3px] border-black overflow-hidden aspect-[16/8.6] group">
              {currentShot && !brokenShots[shotIndex] ? (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(shots, shotIndex)}
                  aria-label={`Open full screen view of ${currentShot.label}`}
                  className="block w-full h-full cursor-zoom-in relative"
                >
                  <img
                    src={currentShot.src}
                    alt={currentShot.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenShots((prev) => ({ ...prev, [shotIndex]: true }))
                    }
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                  <span className="absolute top-3 right-3 bg-white border-[2px] border-black px-2.5 py-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-black brutal-shadow-sm opacity-95 group-hover:bg-[#B4FF39] transition-colors">
                    <Maximize2 className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    <span>Expand</span>
                  </span>
                </button>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#F4F4F0] p-6 text-center">
                  <span className="font-display text-2xl font-black text-black">TRACKRAIL</span>
                  <span className="font-mono text-xs text-black/70 mt-1">
                    {currentShot?.label ?? 'Live Train Tracking Platform'}
                  </span>
                </div>
              )}
            </div>

            {/* Screenshot Caption + Interactive Switcher Dots */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] sm:text-xs font-semibold text-black leading-snug">
                {currentShot?.label}
              </p>

              <div className="flex items-center gap-2" role="tablist" aria-label="TrackRail screenshots">
                {shots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === shotIndex}
                    aria-label={`View screenshot ${idx + 1}: ${shot.label}`}
                    onClick={() => setShotIndex(idx)}
                    className={`h-3 transition-all border-[2px] border-black cursor-pointer ${
                      idx === shotIndex
                        ? 'w-7 bg-black'
                        : 'w-3 bg-white hover:bg-[#B4FF39]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* TrackRail Body Details */}
          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="font-display text-2xl sm:text-[26px] font-black uppercase tracking-tight text-black">
                {trackRail.title}
              </h3>
              <span className="font-mono text-xs font-semibold text-black/65">
                {trackRail.category}
              </span>
            </div>

            <p className="font-sans text-[15px] text-black/90 leading-relaxed mb-4 max-w-[66ch]">
              {trackRail.shortDescription}
            </p>

            {/* Unboxed Metadata Tech Line */}
            <p className="font-mono text-xs text-black/75 leading-relaxed mb-5">
              {trackRail.stack.join(' · ')}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProject(trackRail)}
                className="brutal-btn inline-flex items-center gap-2 bg-[#B4FF39] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black cursor-pointer whitespace-nowrap"
              >
                <span>VIEW DETAILS</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </button>

              {trackRail.links.live && (
                <a
                  href={trackRail.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-1.5 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#F4F4F0] whitespace-nowrap"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                </a>
              )}

              {trackRail.links.github && (
                <a
                  href={trackRail.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-1.5 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#F4F4F0] whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  <span>GITHUB</span>
                </a>
              )}

              {trackRail.links.youtube && (
                <a
                  href={trackRail.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-1.5 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#F4F4F0] whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  <span>VIDEO DEMO</span>
                </a>
              )}
            </div>
          </div>
        </article>
      </div>

      {/* SECONDARY PROJECTS — Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {secondaryProjects.map((project, idx) => {
          const Icon = idx === 0 ? Terminal : Lock;
          return (
            <article
              key={project.id}
              className="border-[3px] border-black bg-[#FAFAFA] p-5 flex flex-col justify-between brutal-shadow-sm hover:bg-white transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5CFA]">
                    {project.category}
                  </span>
                  <Icon className="w-4 h-4 stroke-[2.25] text-black shrink-0" aria-hidden="true" />
                </div>

                <h3 className="font-display text-lg font-black uppercase tracking-tight text-black mb-2 leading-snug">
                  {project.title}
                </h3>

                <p className="font-sans text-[13.5px] text-black/85 leading-relaxed mb-3">
                  {project.shortDescription}
                </p>

                <p className="font-mono text-[11px] text-black/65 leading-relaxed mb-4">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="self-start inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:text-[#7C5CFA] underline underline-offset-4 decoration-2 cursor-pointer"
              >
                <span>Read details</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
