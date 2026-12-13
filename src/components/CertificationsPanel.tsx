import { ArrowRight, Award, FileBadge } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolio';

interface CertificationsPanelProps {
  onOpenCredentials: () => void;
}

export function CertificationsPanel({ onOpenCredentials }: CertificationsPanelProps) {
  return (
    <aside
      id="certifications"
      className="lg:col-span-4 bg-[#B4FF39] border-t-[3px] lg:border-t-0 lg:border-l-[3px] border-black p-6 sm:p-8 flex flex-col justify-between gap-8"
    >
      <div>
        {/* Certifications Header */}
        <h2 className="font-display text-2xl sm:text-[26px] font-black uppercase tracking-tight text-black mb-5">
          CERTIFICATIONS
        </h2>

        {/* Exact Infosys Springboard Cards (no fabricated images or IDs) */}
        <div className="space-y-4 mb-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={cert.title}
              className="bg-[#EFEFEF] border-[3px] border-black p-5 brutal-shadow"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-black/65">
                  0{idx + 1} / {cert.issuer}
                </span>
                <FileBadge className="w-4 h-4 stroke-[2.25] text-black shrink-0" aria-hidden="true" />
              </div>
              <h3 className="font-display text-[17px] font-black leading-snug text-black mb-2">
                {cert.title}
              </h3>
              <p className="font-mono text-xs font-medium text-black/75">
                {cert.date}
              </p>
            </div>
          ))}
        </div>

        {/* Achievements Block */}
        <div className="pt-6 border-t-[3px] border-black">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 stroke-[2.5] text-black" aria-hidden="true" />
            <h2 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
              ACHIEVEMENTS
            </h2>
          </div>

          <div className="space-y-4">
            {ACHIEVEMENTS.map((item) => (
              <div key={item.title} className="bg-white border-[3px] border-black p-4 brutal-shadow-sm">
                <h3 className="font-display text-[15px] font-black text-black leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="font-sans text-[13.5px] text-black/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action matching Reference */}
      <button
        type="button"
        onClick={onOpenCredentials}
        className="brutal-btn w-full inline-flex items-center justify-center gap-2 bg-white px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-black hover:bg-[#FAFAFA] cursor-pointer"
      >
        <span>RESUME &amp; ACADEMIC CV</span>
        <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
      </button>
    </aside>
  );
}
