import { BookOpen, Cpu } from 'lucide-react';
import { INTERESTS, READING_LIST } from '../data/portfolio';

export function InterestsSection() {
  return (
    <section
      id="interests"
      className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-black bg-white"
    >
      {/* Left: Technical Interests */}
      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black">
        <div className="flex items-center gap-2.5 mb-4">
          <Cpu className="w-5 h-5 stroke-[2.5] text-[#7C5CFA]" aria-hidden="true" />
          <h2 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
            TECHNICAL INTERESTS
          </h2>
        </div>

        <p className="font-sans text-[14.5px] text-black/80 leading-relaxed mb-5 max-w-[54ch]">
          Areas I am actively studying and exploring alongside my undergraduate coursework and engineering projects.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
          {INTERESTS.map((interest, idx) => (
            <div
              key={interest}
              className="flex items-baseline gap-2.5 py-2 border-b-[2px] border-black/15"
            >
              <span className="font-mono text-[11px] font-bold text-[#7C5CFA] tabular-nums">
                0{idx + 1}.
              </span>
              <span className="font-sans text-[14.5px] font-semibold text-black">
                {interest}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Technical Reading (Completed vs Future clearly separated) */}
      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-[#FAFAFA]">
        <div className="flex items-center gap-2.5 mb-5">
          <BookOpen className="w-5 h-5 stroke-[2.5] text-black" aria-hidden="true" />
          <h2 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
            TECHNICAL READING
          </h2>
        </div>

        {/* Completed Reading */}
        <div className="mb-6">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-black mb-2.5">
            Completed Reading
          </p>
          {READING_LIST.completed.map((paper) => (
            <div
              key={paper.title}
              className="bg-white border-[3px] border-black p-4 brutal-shadow-sm"
            >
              <h3 className="font-display text-base font-black text-black leading-snug">
                {paper.title}
              </h3>
              <p className="font-mono text-xs font-semibold text-[#7C5CFA] mt-0.5">
                {paper.authors}
              </p>
              <p className="font-sans text-[13.5px] text-black/80 leading-relaxed mt-2">
                {paper.note}
              </p>
            </div>
          ))}
        </div>

        {/* Future Reading List */}
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-black/65 mb-2">
            Future Reading List (Planned)
          </p>
          <p className="font-mono text-xs text-black/85 leading-relaxed">
            {READING_LIST.future.map((p) => `${p.title} (${p.year})`).join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
