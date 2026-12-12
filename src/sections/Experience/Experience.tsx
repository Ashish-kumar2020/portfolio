
import { useEffect, useRef, useState } from "react";
import type { ElementType } from "react";

import {
  Code2,
  Layers3,
  Zap,
  Users,
  CalendarDays,
  MapPin,
} from "lucide-react";

import {
  SiReact,
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiPixiv,
} from "react-icons/si";

// Types

type Tech = {
  name: string;
  icon?: ElementType;
  fallback?: string;
  color: string;
};

type ExperienceItem = {
  company: string;
  subtitle?: string;
  role: string;
  duration: string;
  location: string;
  contributions: string[];
  technologies: Tech[];
};

// Statistics

const stats = [
  {
    icon: Code2,
    value: "4+",
    label: "Years Experience",
  },
  {
    icon: Layers3,
    value: "5+",
    label: "Projects Delivered",
  },
  {
    icon: Zap,
    value: "~10s",
    label: "Load Time Improved",
  },
  {
    icon: Users,
    value: "5",
    label: "Slot Games Developed",
  },
];

// Experience data

const experiences: ExperienceItem[] = [
  {
    company: "Arrise Solutions Pvt. Ltd.",
    subtitle: "A Pragmatic Play Company",
    role: "SDE – II (Frontend)",
    duration: "Jun 2023 – Present",
    location: "Noida, India",

    contributions: [
      "Built and optimized real-time betting and streaming interfaces for high-traffic users.",
      "Developed a 2D overlay real-time leaderboard with a focus on low latency.",
      "Improved application loading performance by approximately 10 seconds through performance optimization.",
      "Developed 5 slot games using TypeScript and PixiJS.",
      "Maintained legacy applications involving C++ and Lua.",
    ],

    technologies: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "PixiJS", icon: SiPixiv, color: "#E91E63" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    ],
  },
];

// Technology pill

function TechPill({ tech }: { tech: Tech }) {
  const Icon = tech.icon;

  return (
    <span className="inline-flex min-h-9.5 items-center gap-2 whitespace-nowrap rounded-full border border-[#EAE2DC] bg-white px-3 py-1.5 text-xs font-medium text-[#292421] transition-colors duration-200 hover:border-[#CDB9A9] hover:bg-[#F8F1EB]">
      {Icon ? (
        <Icon
          size={18}
          className="shrink-0"
          style={{ color: tech.color }}
        />
      ) : (
        <span
          className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md text-[9px] font-bold"
          style={{
            color: tech.color,
            backgroundColor: "#F3EFEA",
          }}
        >
          {tech.fallback}
        </span>
      )}

      {tech.name}
    </span>
  );
}

// Main Experience component

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll position inside the Experience section

  useEffect(() => {
    let frameId = 0;

    const updateProgress = () => {
      cancelAnimationFrame(frameId);

      frameId = requestAnimationFrame(() => {
        const element = timelineRef.current;

        if (!element) return;

        const rect = element.getBoundingClientRect();

        const viewportCenter = window.innerHeight * 0.5;

        const progress =
          (viewportCenter - rect.top) / rect.height;

        setScrollProgress(
          Math.min(1, Math.max(0, progress))
        );
      });
    };

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    updateProgress();

    return () => {
      cancelAnimationFrame(frameId);

      window.removeEventListener("scroll", updateProgress);

      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden bg-[#FFFCFA] py-16 sm:py-20 lg:min-h-[calc(100svh-80px)] lg:py-12"
    >
      {/* Background decoration */}

      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-100 w-100 rounded-full bg-[#F7EDE5] opacity-50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-64 -left-40 -z-10 h-105 w-150 rounded-full bg-[#F5EAE1] opacity-50 blur-3xl" />

      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14">

        {/* Heading and statistics */}

        <div className="flex flex-col justify-between gap-8 xl:flex-row xl:items-center">

          <div className="max-w-185">

            <div className="flex items-center gap-6">
              <span className="text-sm font-bold tracking-[0.25em] text-primary">
                EXPERIENCE
              </span>

              <span className="h-0.5 w-16.25 bg-secondary" />
            </div>

            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-text sm:text-5xl lg:text-[52px]">
              My Professional{" "}
              <span className="text-secondary">
                Journey
              </span>
            </h2>

            <p className="mt-3 max-w-182.5 text-sm leading-6 text-[#524943] sm:text-base">
              4+ years of experience building high-performance,
              scalable and interactive web applications, with a
              strong focus on frontend engineering.
            </p>

          </div>

          {/* Statistics */}

          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 xl:min-w-152.5 xl:gap-0">

            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center px-3 text-center ${
                    index !== 0
                      ? "sm:border-l sm:border-[#E8E0DA]"
                      : ""
                  }`}
                >
                  <Icon
                    size={29}
                    strokeWidth={1.7}
                    className="mb-2 text-[#71503B]"
                  />

                  <span className="text-2xl font-bold tracking-tight text-text tabular-nums">
                    {stat.value}
                  </span>

                  <span className="mt-1 text-xs text-[#524943] sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              );
            })}

          </div>

        </div>

        {/* Experience timeline */}

        <div
          ref={timelineRef}
          className="relative mt-10 sm:mt-12"
        >

          {/* Timeline background rail */}

          <div className="absolute bottom-10 left-2.75 top-6 hidden w-px bg-[#C5A991] md:block" />

          {/* Moving timeline indicator */}

          <div className="absolute bottom-10 left-2.75 top-6 hidden -translate-x-1/2 md:block">

            <div
              className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#A98770] bg-[#FFFCFA] transition-[top] duration-150 ease-out"
              style={{
                top: `${scrollProgress * 100}%`,
              }}
            >
              <div className="absolute inset-1.25 rounded-full bg-[#71503B]" />
            </div>

          </div>

          {/* Experience cards */}

          <div className="space-y-5 md:pl-14">

            {experiences.map((experience) => (

              <article
                key={experience.company}
                className="rounded-3xl border border-[#E9E1DA] bg-white/75 p-5 transition-colors duration-200 hover:border-[#CDB9A9] sm:p-6 lg:p-7"
              >

                <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.15fr_1.15fr_0.95fr] lg:gap-8">

                  {/* Company details */}

                  <div className="min-w-0">

                    <div className="flex items-start gap-4">

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] border border-[#F0E6DE] bg-[#FAF3ED]">
                        <Layers3
                          size={29}
                          className="text-[#C47B26]"
                        />
                      </div>

                      <div className="min-w-0">

                        <h3 className="text-lg font-bold leading-snug tracking-tight text-text sm:text-xl">
                          {experience.company}
                        </h3>

                        {experience.subtitle && (
                          <p className="mt-1 text-sm text-[#524943]">
                            ({experience.subtitle})
                          </p>
                        )}

                        <p className="mt-2 font-semibold text-[#71503B]">
                          {experience.role}
                        </p>

                      </div>

                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs text-[#524943] sm:text-sm">

                      <span className="flex items-center gap-2">
                        <CalendarDays size={17} />
                        {experience.duration}
                      </span>

                      <span className="hidden h-5 w-px bg-[#E4DDD6] sm:block" />

                      <span className="flex items-center gap-2">
                        <MapPin size={17} />
                        {experience.location}
                      </span>

                    </div>

                  </div>

                  {/* Key contributions */}

                  <div className="min-w-0 border-t border-[#E9E1DA] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">

                    <h4 className="mb-3 text-base font-bold text-text">
                      Key Contributions
                    </h4>

                    <ul className="space-y-2">

                      {experience.contributions.map((item) => (

                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-normal text-[#292421] sm:text-sm"
                        >
                          <span className="mt-1.75 h-1.5 w-1.5 shrink-0 rounded-full bg-[#71503B]" />

                          <span>{item}</span>
                        </li>

                      ))}

                    </ul>

                  </div>

                  {/* Tech stack */}

                  <div className="min-w-0 border-t border-[#E9E1DA] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">

                    <h4 className="mb-4 text-base font-bold text-text">
                      Tech Stack
                    </h4>

                    <div className="flex flex-wrap gap-2">

                      {experience.technologies.map((tech) => (

                        <TechPill
                          key={tech.name}
                          tech={tech}
                        />

                      ))}

                    </div>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
