import { useState } from 'react';
import { Code, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL, ProjectItem, ProjectScreenshot } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SkillsStrip } from './components/SkillsStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificationsPanel } from './components/CertificationsPanel';
import { InterestsSection } from './components/InterestsSection';
import { EducationContact } from './components/EducationContact';
import {
  ContactModal,
  CredentialsModal,
  LightboxModal,
  ProjectModal,
} from './components/Modals';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightbox, setLightbox] = useState<{
    shots: ProjectScreenshot[];
    index: number;
  } | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [credentialsOpen, setCredentialsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F4F0] md:py-6 md:px-6 lg:px-8">
      {/* Main Framed Neo-Brutalist Canvas matching Reference */}
      <div className="max-w-[1360px] mx-auto bg-white border-x-0 md:border-[3px] border-black md:shadow-[8px_8px_0px_0px_#000000]">
        <Navbar onOpenContact={() => setContactOpen(true)} />

        <main>
          <Hero />

          <SkillsStrip />

          {/* Main Asymmetric Grid: Featured Projects + Certifications & Achievements */}
          <section className="grid grid-cols-1 lg:grid-cols-12 border-b-[3px] border-black items-stretch">
            <ProjectsSection
              onSelectProject={(project) => setSelectedProject(project)}
              onOpenLightbox={(shots, index) => setLightbox({ shots, index })}
            />
            <CertificationsPanel
              onOpenCredentials={() => setCredentialsOpen(true)}
            />
          </section>

          <InterestsSection />

          <EducationContact onOpenContact={() => setContactOpen(true)} />
        </main>

        {/* Footer matching Reference */}
        <footer className="bg-white flex flex-col sm:flex-row items-stretch justify-between">
          <a
            href="#top"
            className="flex items-center justify-center sm:justify-start gap-2 px-6 py-4 bg-[#B4FF39] border-b-[3px] sm:border-b-0 sm:border-r-[3px] border-black font-mono text-sm font-bold tracking-tight text-black hover:bg-[#a6f029] transition-colors whitespace-nowrap shrink-0"
          >
            <Code2 className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            <span>{PERSONAL.brand}</span>
          </a>

          <div className="flex-1 flex items-center justify-center px-6 py-4 text-center border-b-[3px] sm:border-b-0 border-black">
            <p className="font-mono text-xs text-black/80">
              © 2026 Dhruv Sharma. Built with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>

          <div className="flex items-center justify-center gap-2.5 px-6 py-3.5 sm:border-l-[3px] border-black shrink-0">
            <a
              href={PERSONAL.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center w-9 h-9 bg-white border-[2px] border-black text-black hover:bg-[#B4FF39] transition-colors brutal-shadow-sm"
            >
              <Github className="w-4 h-4 stroke-[2.25]" />
            </a>
            <a
              href={PERSONAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-9 h-9 bg-white border-[2px] border-black text-black hover:bg-[#B4FF39] transition-colors brutal-shadow-sm"
            >
              <Linkedin className="w-4 h-4 stroke-[2.25]" />
            </a>
            <a
              href={PERSONAL.codolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Codolio"
              className="flex items-center justify-center w-9 h-9 bg-white border-[2px] border-black text-black hover:bg-[#B4FF39] transition-colors brutal-shadow-sm"
            >
              <Code className="w-4 h-4 stroke-[2.25]" />
            </a>
            <a
              href={`mailto:${PERSONAL.email}`}
              aria-label="Email"
              className="flex items-center justify-center w-9 h-9 bg-white border-[2px] border-black text-black hover:bg-[#B4FF39] transition-colors brutal-shadow-sm"
            >
              <Mail className="w-4 h-4 stroke-[2.25]" />
            </a>
          </div>
        </footer>
      </div>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={(shots, index) => setLightbox({ shots, index })}
      />

      <LightboxModal
        state={lightbox}
        onChangeIndex={(index) =>
          setLightbox((prev) => (prev ? { ...prev, index } : null))
        }
        onClose={() => setLightbox(null)}
      />

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <CredentialsModal
        open={credentialsOpen}
        onClose={() => setCredentialsOpen(false)}
      />
    </div>
  );
}
