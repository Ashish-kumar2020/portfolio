import { ArrowRight, Download } from "lucide-react";

import { socialLinks } from "../../data/data";



export default function HeroContent() {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-3 rounded-full border border-[#D8E2D7] bg-[#F8FBF7]/90 px-5 py-2.5 backdrop-blur-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-[#4C9B68]" />

        <span className="text-sm font-medium text-[#365B43]">
          Available for Work
        </span>
      </div>

      <h1 className="mt-9 text-[clamp(42px,7vw,82px)] font-semibold leading-[1.08] tracking-[-0.055em] text-text">
        Ashish Kumar Singh
      </h1>

      <h2 className="mt-6 text-[clamp(22px,3.2vw,38px)] font-semibold leading-tight tracking-[-0.035em]">
        <span className="text-text">Frontend Engineer</span>

        <span className="mx-3 text-[#A28B7B]">→</span>

        <span className="text-secondary">Full-Stack AI Engineer</span>
      </h2>

      <p className="mt-7 max-w-180 text-base leading-8 text-muted sm:text-lg lg:text-xl">
        I build performant, scalable web products and intelligent AI
        applications with a frontend-first approach.
      </p>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#projects"
          className="group inline-flex min-h-14.5 items-center justify-center gap-3 rounded-full border border-secondary bg-white/70 px-8 text-sm font-semibold text-primary backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#713F2C] hover:text-white"
        >
          <span className="transition-colors group-hover:text-white">
            View Projects
          </span>

          <ArrowRight
            size={18}
            className="transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
          />
        </a>

        <a
          href="/resume.pdf"
          download
          className="group inline-flex min-h-14.5 items-center justify-center gap-3 rounded-full border border-secondary bg-white/70 px-8 text-sm font-semibold text-primary backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:bg-[#713F2C] hover:text-white"
        >
          <Download
            size={18}
            className="transition-colors group-hover:text-white"
          />

          <span className="transition-colors group-hover:text-white">
            Download Resume
          </span>
        </a>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            aria-label={label}
            title={label}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E8E1DB] bg-white/80 text-text backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-secondary hover:text-secondary"
          >
            <Icon size={21} />
          </a>
        ))}
      </div>
    </div>
  );
}
