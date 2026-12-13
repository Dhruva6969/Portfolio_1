import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
} from 'lucide-react';
import { FEATURED_SKILLS_STRIP, SKILL_GROUPS } from '../data/portfolio';

const SKILL_ICON_MAP = {
  'C++': Cpu,
  Python: Code2,
  'React 19': Layers,
  'Node.js': Server,
  PostgreSQL: Database,
  Git: GitBranch,
} as const;

export function SkillsStrip() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="skills" className="border-b-[3px] border-black bg-white">
      {/* Top Iconic Horizontal Strip matching Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="lg:col-span-2 bg-[#7C5CFA] hover:bg-[#6a48ee] text-white px-6 py-5 lg:py-6 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black flex lg:flex-col items-center lg:items-start justify-between lg:justify-center gap-2 transition-colors cursor-pointer text-left"
        >
          <span className="font-display text-xl lg:text-2xl font-black tracking-wide uppercase">
            SKILLS
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white/95">
            {expanded ? (
              <>
                <span>HIDE ALL</span>
                <ChevronUp className="w-4 h-4 stroke-[2.5]" />
              </>
            ) : (
              <>
                <span>VIEW ALL</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </>
            )}
          </span>
        </button>

        <div className="lg:col-span-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 divide-y-[2px] sm:divide-y-0 sm:divide-x-[2px] divide-black/15">
          {FEATURED_SKILLS_STRIP.map((skill) => {
            const Icon = SKILL_ICON_MAP[skill.name as keyof typeof SKILL_ICON_MAP] ?? Code2;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setExpanded(true)}
                className="flex flex-col items-center justify-center gap-2.5 px-4 py-6 hover:bg-[#B4FF39]/40 transition-colors cursor-pointer"
              >
                <Icon className="w-7 h-7 stroke-[2] text-black" aria-hidden="true" />
                <span className="font-mono text-xs font-bold text-black whitespace-nowrap">
                  {skill.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable Complete Skills Breakdown (Zero Fake Percentages) */}
      <div
        className={`border-t-[3px] border-black bg-[#FAFAFA] transition-all ${
          expanded ? 'block' : 'hidden'
        }`}
      >
        <div className="px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 border-b-[2px] border-black/15">
          <div>
            <h2 className="font-display text-lg font-black uppercase tracking-tight text-black">
              Technical Skills &amp; Foundations
            </h2>
            <p className="font-mono text-xs text-black/70 mt-0.5">
              Grouped by area of study and practical project use.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="font-mono text-xs font-bold uppercase tracking-wider text-black hover:text-[#7C5CFA] inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Collapse</span>
            <ChevronUp className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y-[2px] sm:divide-y-0 border-black">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className={`p-5 sm:p-6 border-b-[2px] sm:border-r-[2px] border-black/15 ${
                group.highlight ? 'bg-[#B4FF39]/25' : 'bg-white'
              }`}
            >
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7C5CFA] mb-3">
                {group.category}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="font-sans text-[13.5px] font-medium text-black leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
