import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Play,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CERTIFICATIONS,
  PERSONAL,
  ProjectItem,
  ProjectScreenshot,
} from '../data/portfolio';

function useEscapeKey(onClose: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, active]);
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenLightbox: (shots: ProjectScreenshot[], index: number) => void;
}

export function ProjectModal({ project, onClose, onOpenLightbox }: ProjectModalProps) {
  useEscapeKey(onClose, Boolean(project));
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white border-[3px] border-black brutal-shadow-lg my-auto overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#B4FF39] border-b-[3px] border-black">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-black/75">
              {project.category}
            </p>
            <h2
              id="project-modal-title"
              className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black truncate"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="brutal-btn flex items-center justify-center w-10 h-10 bg-white text-black hover:bg-[#FF7BA5] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 max-h-[78vh] overflow-y-auto space-y-6">
          {/* Paragraphs */}
          <div className="space-y-3">
            {project.fullDescription.map((para, idx) => (
              <p key={idx} className="font-sans text-[15px] text-black/90 leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Screenshot Strip if available */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-black mb-3">
                Screenshots (Click to enlarge)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => onOpenLightbox(project.screenshots!, idx)}
                    className="group text-left border-[3px] border-black bg-[#FAFAFA] overflow-hidden cursor-zoom-in brutal-shadow-sm hover:bg-[#FF7BA5]/30 transition-colors"
                  >
                    <div className="aspect-[16/10] overflow-hidden border-b-[2px] border-black bg-white">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <p className="p-2 font-mono text-[10.5px] font-bold text-black leading-snug">
                      {shot.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Key Features / Contributions */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#7C5CFA] mb-3">
              {project.id === 'cuda-llm' ? 'Contribution & Scope' : 'Key Features'}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="font-sans text-[14px] text-black/90 leading-snug flex items-start gap-2"
                >
                  <span className="font-mono font-bold text-black mt-0.5 shrink-0">+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-black mb-2">
              Technical Stack
            </h3>
            <p className="font-mono text-xs text-black/80 leading-relaxed">
              {project.stack.join(' · ')}
            </p>
          </div>

          {/* Honest Note */}
          {project.note && (
            <div className="bg-[#FAFAFA] border-[2px] border-black p-4">
              <p className="font-mono text-xs text-black/85 leading-relaxed">
                {project.note}
              </p>
            </div>
          )}

          {/* Project Links */}
          {(project.links.live || project.links.github || project.links.youtube) && (
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t-[2px] border-black/15">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-1.5 bg-[#B4FF39] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black whitespace-nowrap"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-1.5 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black whitespace-nowrap"
                >
                  <Github className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>GitHub</span>
                </a>
              )}
              {project.links.youtube && (
                <a
                  href={project.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn inline-flex items-center gap-1.5 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>YouTube Demo</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface LightboxProps {
  state: { shots: ProjectScreenshot[]; index: number } | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function LightboxModal({ state, onChangeIndex, onClose }: LightboxProps) {
  useEscapeKey(onClose, Boolean(state));

  useEffect(() => {
    if (!state) return;
    const handleArrows = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        onChangeIndex(state.index === 0 ? state.shots.length - 1 : state.index - 1);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex(state.index === state.shots.length - 1 ? 0 : state.index + 1);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [state, onChangeIndex]);

  if (!state) return null;
  const current = state.shots[state.index];

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot viewer"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-white border-[3px] border-black brutal-shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[#FF7BA5] border-b-[3px] border-black">
          <div className="min-w-0">
            <p className="font-mono text-xs font-bold uppercase text-black truncate">
              {current.label}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                onChangeIndex(state.index === 0 ? state.shots.length - 1 : state.index - 1)
              }
              aria-label="Previous screenshot"
              className="brutal-btn flex items-center justify-center w-9 h-9 bg-white text-black cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeIndex(state.index === state.shots.length - 1 ? 0 : state.index + 1)
              }
              aria-label="Next screenshot"
              className="brutal-btn flex items-center justify-center w-9 h-9 bg-white text-black cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.5]" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screenshot viewer"
              className="brutal-btn flex items-center justify-center w-9 h-9 bg-[#B4FF39] text-black cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        <div className="bg-[#111111] flex items-center justify-center max-h-[72vh] overflow-hidden">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="w-full h-auto max-h-[72vh] object-contain"
          />
        </div>

        <div className="px-5 py-3.5 bg-white border-t-[3px] border-black flex flex-wrap items-center justify-between gap-2">
          <p className="font-sans text-[13.5px] text-black/85">{current.caption}</p>
          <span className="font-mono text-xs font-bold text-black/65 tabular-nums">
            {state.index + 1} / {state.shots.length}
          </span>
        </div>
      </div>
    </div>
  );
}

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  useEscapeKey(onClose, open);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  if (!open) return null;

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored cleanly if clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border-[3px] border-black brutal-shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#7C5CFA] border-b-[3px] border-black text-white">
          <h2
            id="contact-modal-title"
            className="font-display text-xl font-black uppercase tracking-tight"
          >
            GET IN TOUCH
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="brutal-btn flex items-center justify-center w-9 h-9 bg-white text-black hover:bg-[#B4FF39] cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="font-sans text-[15px] text-black/90 leading-relaxed">
            Have an interesting idea, technical challenge, or opportunity? I&apos;d love to connect.
          </p>

          {/* Direct Email */}
          <div className="border-[3px] border-black bg-[#FAFAFA] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-black/60">
                Email
              </p>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="font-mono text-xs sm:text-sm font-bold text-black hover:text-[#7C5CFA] truncate block"
              >
                {PERSONAL.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copyText(PERSONAL.email, 'email')}
              aria-label="Copy email address"
              className="brutal-btn flex items-center gap-1.5 bg-white px-3 py-2 font-mono text-[11px] font-bold text-black hover:bg-[#B4FF39] shrink-0 cursor-pointer"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="border-[3px] border-black bg-[#FAFAFA] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-black/60">
                Phone
              </p>
              <a
                href={`tel:${PERSONAL.phone.replace(/\s+/g, '')}`}
                className="font-mono text-xs sm:text-sm font-bold text-black hover:text-[#7C5CFA] tabular-nums"
              >
                {PERSONAL.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copyText(PERSONAL.phone, 'phone')}
              aria-label="Copy phone number"
              className="brutal-btn flex items-center gap-1.5 bg-white px-3 py-2 font-mono text-[11px] font-bold text-black hover:bg-[#B4FF39] shrink-0 cursor-pointer"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Phone className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Profile Links */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn flex items-center justify-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase text-black hover:bg-[#B4FF39]"
            >
              <Github className="w-4 h-4 stroke-[2.5]" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn flex items-center justify-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase text-black hover:bg-[#B4FF39]"
            >
              <Linkedin className="w-4 h-4 stroke-[2.5]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL.codolio}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn flex items-center justify-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase text-black hover:bg-[#B4FF39]"
            >
              <Code className="w-4 h-4 stroke-[2.5]" />
              <span>Codolio</span>
            </a>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="brutal-btn flex items-center justify-center gap-2 bg-[#B4FF39] px-4 py-2.5 font-mono text-xs font-bold uppercase text-black"
            >
              <Mail className="w-4 h-4 stroke-[2.5]" />
              <span>Send Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CredentialsModalProps {
  open: boolean;
  onClose: () => void;
}

export function CredentialsModal({ open, onClose }: CredentialsModalProps) {
  useEscapeKey(onClose, open);
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credentials-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border-[3px] border-black brutal-shadow-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#B4FF39] border-b-[3px] border-black">
          <h2
            id="credentials-modal-title"
            className="font-display text-xl font-black uppercase tracking-tight text-black"
          >
            RESUME, CV &amp; CERTIFICATIONS
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close credentials dialog"
            className="brutal-btn flex items-center justify-center w-9 h-9 bg-white text-black hover:bg-[#FF7BA5] cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Downloadable PDFs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border-[3px] border-black bg-[#FAFAFA] p-4 flex flex-col justify-between gap-4">
              <div>
                <FileText className="w-6 h-6 stroke-[2.25] text-black mb-2" />
                <h3 className="font-display text-base font-black uppercase text-black">
                  Resume
                </h3>
                <p className="font-sans text-xs text-black/75 mt-1 leading-relaxed">
                  One-page engineering resume with skills, projects, achievements, and education.
                </p>
              </div>
              <a
                href={ASSETS.resumePdf}
                download="Dhruv_Sharma_Resume.pdf"
                className="brutal-btn inline-flex items-center justify-center gap-1.5 bg-[#B4FF39] px-3 py-2 font-mono text-xs font-bold uppercase text-black"
              >
                <span>Download PDF</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
            </div>

            <div className="border-[3px] border-black bg-[#FAFAFA] p-4 flex flex-col justify-between gap-4">
              <div>
                <FileText className="w-6 h-6 stroke-[2.25] text-black mb-2" />
                <h3 className="font-display text-base font-black uppercase text-black">
                  Academic CV
                </h3>
                <p className="font-sans text-xs text-black/75 mt-1 leading-relaxed">
                  Academic profile highlighting research interests, coursework, reading, and projects.
                </p>
              </div>
              <a
                href={ASSETS.cvPdf}
                download="Dhruv_Sharma_Academic_CV.pdf"
                className="brutal-btn inline-flex items-center justify-center gap-1.5 bg-white px-3 py-2 font-mono text-xs font-bold uppercase text-black hover:bg-[#B4FF39]"
              >
                <span>Download PDF</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
              </a>
            </div>
          </div>

          {/* Exact Certifications */}
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-black mb-3">
              Certifications
            </h3>
            <div className="space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="border-[2px] border-black bg-white p-3.5 flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div>
                    <p className="font-sans text-sm font-bold text-black">{cert.title}</p>
                    <p className="font-mono text-[11px] text-black/70">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-black/75 tabular-nums">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
