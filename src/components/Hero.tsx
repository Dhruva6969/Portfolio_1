import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Code,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { ASSETS, PERSONAL } from '../data/portfolio';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-black items-stretch"
    >
      {/* Left Graph Paper Column */}
      <div className="lg:col-span-6 graph-paper px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14 flex flex-col justify-between border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black">
        <div className="max-w-xl">
          {/* Kicker Tag */}
          <div className="inline-block bg-[#7C5CFA] border-[3px] border-black px-3.5 py-1.5 mb-5 brutal-shadow-sm">
            <span className="font-mono text-xs sm:text-[13px] font-bold tracking-wider text-white uppercase">
              HEY, I&apos;M DHRUV
            </span>
          </div>

          {/* Display Headline */}
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-black leading-[0.95] tracking-[-0.03em] text-black uppercase mb-5 text-balance">
            {PERSONAL.headline}
          </h1>

          {/* Role Line */}
          <p className="font-mono text-xs sm:text-[13px] font-semibold text-black/80 mb-4 leading-relaxed">
            {PERSONAL.role}
          </p>

          {/* Bio Lead */}
          <p className="font-sans text-[15px] sm:text-base text-black/90 leading-relaxed mb-4 max-w-[54ch]">
            Computer Science undergraduate at GCET focused on C++, Data Structures,
            Operating Systems, and full-stack web engineering. {PERSONAL.seeking}
          </p>

          {/* Quiet Location Meta */}
          <div className="flex items-center gap-1.5 font-mono text-xs text-black/70 mb-7">
            <MapPin className="w-3.5 h-3.5 stroke-[2.5] shrink-0" aria-hidden="true" />
            <span>{PERSONAL.location}</span>
            <span aria-hidden="true">·</span>
            <span>B.Tech (2024–2028)</span>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 mb-4">
            <a
              href="#projects"
              className="brutal-btn inline-flex items-center gap-2 bg-[#B4FF39] px-5 py-3 font-mono text-xs sm:text-[13px] font-bold tracking-wider text-black uppercase whitespace-nowrap shrink-0"
            >
              <span>VIEW MY WORK</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>

            <a
              href={ASSETS.resumePdf}
              download="Dhruv_Sharma_Resume.pdf"
              className="brutal-btn inline-flex items-center gap-2 bg-white px-5 py-3 font-mono text-xs sm:text-[13px] font-bold tracking-wider text-black uppercase whitespace-nowrap shrink-0"
            >
              <span>DOWNLOAD RESUME</span>
              <ArrowDown className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </a>
          </div>

          {/* Academic CV Direct Link */}
          <div className="mb-8">
            <a
              href={ASSETS.cvPdf}
              download="Dhruv_Sharma_Academic_CV.pdf"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-black hover:text-[#7C5CFA] underline underline-offset-4 decoration-2 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
              <span>Download Academic CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Connect With Me Row */}
        <div>
          <p className="font-mono text-[11px] font-bold tracking-widest text-black uppercase mb-3">
            CONNECT WITH ME
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="brutal-btn flex items-center justify-center w-11 h-11 bg-white text-black hover:bg-[#B4FF39]"
            >
              <Github className="w-5 h-5 stroke-[2.25]" />
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="brutal-btn flex items-center justify-center w-11 h-11 bg-white text-black hover:bg-[#B4FF39]"
            >
              <Linkedin className="w-5 h-5 stroke-[2.25]" />
            </a>
            <a
              href={PERSONAL.codolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Codolio profile"
              title="Codolio"
              className="brutal-btn flex items-center justify-center w-11 h-11 bg-white text-black hover:bg-[#B4FF39]"
            >
              <Code className="w-5 h-5 stroke-[2.25]" />
            </a>
            <a
              href={`mailto:${PERSONAL.email}`}
              aria-label="Send email to Dhruv Sharma"
              title={PERSONAL.email}
              className="brutal-btn flex items-center justify-center w-11 h-11 bg-white text-black hover:bg-[#B4FF39]"
            >
              <Mail className="w-5 h-5 stroke-[2.25]" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Pink Portrait Column */}
      <div className="lg:col-span-6 bg-[#FF7BA5] px-6 py-10 sm:px-10 sm:py-12 lg:p-12 flex items-center justify-center relative overflow-hidden">
        <div className="relative w-full max-w-[440px] pb-16 sm:pb-14">
          {/* Offset Lime Frame Behind Photo */}
          <div
            aria-hidden="true"
            className="absolute -top-3.5 -right-3.5 w-[78%] h-[78%] bg-[#B4FF39] border-[3px] border-black"
          />

          {/* Framed Portrait Image */}
          <div className="relative z-10 w-[86%] aspect-[4/4.3] bg-white border-[3px] border-black overflow-hidden brutal-shadow">
            {!imgFailed ? (
              <img
                src={ASSETS.portrait}
                alt="Portrait of Dhruv Sharma"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#F4F4F0] p-6 text-center">
                <span className="font-display text-4xl font-black text-black">DS</span>
                <span className="font-mono text-xs text-black/70 mt-2">Dhruv Sharma</span>
              </div>
            )}
          </div>

          {/* Overlapping Purple Code Card */}
          <div className="relative sm:absolute sm:right-0 sm:bottom-0 z-20 -mt-10 sm:mt-0 ml-auto w-[92%] sm:w-[82%] bg-[#7C5CFA] border-[3px] border-black p-4 sm:p-5 brutal-shadow-lg text-white">
            <pre className="font-mono text-[11px] sm:text-[12.5px] leading-[1.6] overflow-x-auto">
              <code>
                <span className="text-[#B4FF39]">&gt; const</span> developer = {'{'}
                {'\n'}  <span className="text-white/95">name:</span>{' '}
                <span className="text-[#FFE066]">&apos;Dhruv Sharma&apos;</span>,
                {'\n'}  <span className="text-white/95">core:</span>{' '}
                <span className="text-[#FFE066]">&apos;C++ &amp; DSA&apos;</span>,
                {'\n'}  <span className="text-white/95">build:</span>{' '}
                <span className="text-[#FFE066]">&apos;React, Node.js&apos;</span>,
                {'\n'}  <span className="text-white/95">exploring:</span>{' '}
                <span className="text-[#FFE066]">&apos;AI/ML &amp; Systems&apos;</span>
                {'\n'}{'}'}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
