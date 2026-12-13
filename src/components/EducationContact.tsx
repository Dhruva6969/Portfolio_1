import { ArrowDown, ArrowRight, FileText } from 'lucide-react';
import { ASSETS, EDUCATION } from '../data/portfolio';

interface EducationContactProps {
  onOpenContact: () => void;
}

export function EducationContact({ onOpenContact }: EducationContactProps) {
  return (
    <section
      id="education"
      className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-black items-stretch"
    >
      {/* Left Pink Vertical Label Block matching Reference */}
      <div className="lg:col-span-2 bg-[#FF7BA5] px-6 py-6 lg:py-10 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black flex lg:flex-col items-center lg:items-start justify-between lg:justify-center gap-2">
        <h2 className="font-display text-xl lg:text-2xl font-black tracking-tight uppercase text-black">
          EDUCATION
        </h2>
        <ArrowRight className="w-5 h-5 stroke-[2.5] text-black shrink-0" aria-hidden="true" />
      </div>

      {/* Center Education Timeline */}
      <div className="lg:col-span-6 bg-white p-6 sm:p-8 lg:p-10 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black flex flex-col justify-between">
        <div className="relative pl-6 sm:pl-7 border-l-[3px] border-black space-y-7 mb-8">
          {EDUCATION.map((item) => (
            <div key={item.institution} className="relative">
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className={`absolute -left-[33px] sm:-left-[37px] top-1.5 w-4 h-4 border-[3px] border-black rounded-full ${
                  item.isCurrent ? 'bg-[#B4FF39]' : 'bg-black'
                }`}
              />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-1">
                <h3 className="font-display text-base sm:text-[17px] font-black uppercase tracking-tight text-black leading-snug">
                  {item.institution}
                </h3>
                <span className="font-mono text-[11px] font-bold text-black/70 tabular-nums whitespace-nowrap">
                  {item.period}
                </span>
              </div>

              <p className="font-sans text-[14.5px] font-semibold text-black/90">
                {item.degree}
              </p>

              <p className="font-mono text-xs text-black/65 mt-0.5">
                {item.location}
                {item.detail ? ` · ${item.detail}` : ''}
              </p>
            </div>
          ))}
        </div>

        {/* Download Resume & Academic CV Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={ASSETS.resumePdf}
            download="Dhruv_Sharma_Resume.pdf"
            className="brutal-btn inline-flex items-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#B4FF39] whitespace-nowrap"
          >
            <span>DOWNLOAD RESUME</span>
            <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          </a>
          <a
            href={ASSETS.cvPdf}
            download="Dhruv_Sharma_Academic_CV.pdf"
            className="brutal-btn inline-flex items-center gap-2 bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#B4FF39] whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
            <span>ACADEMIC CV</span>
          </a>
        </div>
      </div>

      {/* Right Purple Grid Contact CTA Block matching Reference */}
      <div className="lg:col-span-4 graph-paper-purple p-6 sm:p-8 lg:p-10 relative overflow-hidden flex flex-col justify-between min-h-[280px]">
        <div className="relative z-10 max-w-sm">
          <h2 className="font-display text-2xl sm:text-[28px] font-black uppercase leading-[1.05] tracking-tight text-white mb-4">
            LET&apos;S BUILD SOMETHING MEANINGFUL.
          </h2>
          <p className="font-sans text-[14.5px] text-white/95 leading-relaxed mb-6">
            Have an interesting idea, technical challenge, or opportunity? I&apos;d love to connect.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="brutal-btn inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#B4FF39] cursor-pointer whitespace-nowrap"
          >
            <span>GET IN TOUCH</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        {/* Geometric Pink Starburst Accent matching Reference */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="absolute -bottom-8 -right-8 w-36 h-36 pointer-events-none select-none"
        >
          <polygon
            points="60,4 73,32 104,24 91,53 116,72 86,82 90,113 62,96 36,115 37,84 7,76 31,55 15,27 46,34"
            fill="#FF7BA5"
            stroke="#000000"
            strokeWidth="4"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
    </section>
  );
}
