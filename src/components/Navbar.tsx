import { useState } from 'react';
import { ArrowRight, Code2, Menu, X } from 'lucide-react';
import { PERSONAL } from '../data/portfolio';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'SKILLS', href: '#skills' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CERTIFICATIONS', href: '#certifications' },
  { label: 'INTERESTS', href: '#interests' },
  { label: 'EDUCATION', href: '#education' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b-[3px] border-black">
      <div className="flex items-stretch justify-between h-[60px]">
        {/* Left Brand Block */}
        <a
          href="#top"
          className="flex items-center gap-2 px-5 sm:px-6 bg-[#B4FF39] border-r-[3px] border-black font-mono text-sm sm:text-base font-bold tracking-tight text-black hover:bg-[#a6f029] transition-colors whitespace-nowrap shrink-0"
        >
          <Code2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" aria-hidden="true" />
          <span>{PERSONAL.brand}</span>
        </a>

        {/* Center Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-center gap-6 lg:gap-8 px-6 flex-1 min-w-0"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs lg:text-[13px] font-bold tracking-wider text-black hover:text-[#7C5CFA] hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Primary Action */}
        <div className="flex items-stretch shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:flex items-center gap-2 px-5 sm:px-7 bg-[#7C5CFA] border-l-[3px] border-black font-mono text-xs lg:text-[13px] font-bold tracking-wider text-white hover:bg-[#6a48ee] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>CONTACT ME</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden flex items-center justify-center w-[60px] bg-white border-l-[3px] border-black text-black hover:bg-[#B4FF39] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5 stroke-[2.5]" /> : <Menu className="w-5 h-5 stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t-[3px] border-black">
          <nav className="flex flex-col divide-y-[2px] divide-black" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-6 py-3.5 font-mono text-sm font-bold tracking-wider text-black hover:bg-[#B4FF39] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="flex items-center justify-between px-6 py-4 bg-[#7C5CFA] font-mono text-sm font-bold tracking-wider text-white hover:bg-[#6a48ee] transition-colors cursor-pointer"
            >
              <span>CONTACT ME</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
