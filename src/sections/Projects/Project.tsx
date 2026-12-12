
import {
  ArrowUpRight,
  ExternalLink,
  BookOpen,
  Code2,
  BarChart3,
  Play,
  Star,
} from "lucide-react";

import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiNextdotjs,
  SiStripe,
  SiRedux,
  SiTailwindcss,
} from "react-icons/si";

import type { IconType } from "react-icons";

import streamvibePreview from "../../assets/streamvibe-preview.webp";
import shopmatePreview from "../../assets/shopmate-preview.webp";
import pixijsPreview from "../../assets/pixijs-slot-preview.webp";
import devatlasLaptop from "../../assets/devatlas-laptop.webp";

// --------------------------------------------------
// Types
// --------------------------------------------------

type Tech = {
  name: string;
  icon?: IconType;
  color?: string;
};

type Project = {
  title: string;
  description: string;
  slug: string;
  image: string;
  imageAlt: string;
  technologies: Tech[];
};

// --------------------------------------------------
// Featured project technologies
// --------------------------------------------------

const featuredTech: Tech[] = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
];

// --------------------------------------------------
// Projects data
// --------------------------------------------------

const projects: Project[] = [
  {
    title: "StreamVibe",
    slug: "streamvibe",
    description:
      "A video streaming web app with authentication, watch history and optimized load performance.",
    image: streamvibePreview,
    imageAlt: "StreamVibe video streaming application preview",
    technologies: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Amazon Clone Lite",
    slug: "amazon-clone",
    description:
      "An e-commerce web app with authentication, product catalog, cart and secure payments using Stripe.",
    image: shopmatePreview,
    imageAlt: "ShopMate e-commerce application preview",
    technologies: [
      { name: "Next.js", icon: SiNextdotjs, color: "#111111" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Stripe", icon: SiStripe, color: "#635BFF" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    ],
  },
  {
    title: "PixiJS Slot Game",
    slug: "pixijs-slot-game",
    description:
      "A browser-based slot game built with PixiJS and TypeScript with smooth animations and optimized rendering.",
    image: pixijsPreview,
    imageAlt: "PixiJS slot machine game interface preview",
    technologies: [
      { name: "PixiJS", color: "#E91E63" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Canvas / WebGL", color: "#C47B26" },
    ],
  },
];

// --------------------------------------------------
// Inline technology component
// --------------------------------------------------

function TechInline({ tech }: { tech: Tech }) {
  const Icon = tech.icon;

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-[#30251F] sm:text-[13px]">
      {Icon ? (
        <Icon size={19} color={tech.color} />
      ) : (
        <span
          className="flex h-5 w-5 items-center justify-center text-xs font-bold"
          style={{ color: tech.color }}
        >
          {tech.name === "PixiJS" ? "P" : "</>"}
        </span>
      )}

      {tech.name}
    </span>
  );
}

// --------------------------------------------------
// Feature highlight component
// --------------------------------------------------

function FeaturePill({
  icon: Icon,
  label,
}: {
  icon: IconType | typeof BookOpen;
  label: string;
}) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#FAF6F2] px-3 py-2 text-[11px] font-medium text-primary sm:text-xs">
      <Icon size={15} />
      {label}
    </span>
  );
}

// --------------------------------------------------
// Featured project
// --------------------------------------------------

function FeaturedProject() {
  const features = [
    { icon: BookOpen, label: "Notes & Topics" },
    { icon: Code2, label: "Code Playground" },
    { icon: BarChart3, label: "Progress Tracking" },
    { icon: Play, label: "Interview Mode" },
  ];

  return (
    <article className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[22px] border border-[#E9E1DA] bg-white/85 p-6 sm:p-8 lg:grid-cols-2 lg:gap-8 lg:p-8 xl:gap-10">

      {/* Left content */}
      <div className="min-w-0">

        {/* Featured badge */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F5E9E1] px-3 py-1.5 text-xs font-semibold text-[#5C3E2C]">
            <Star size={13} fill="currentColor" />
            Featured Project
          </span>
        </div>

        {/* Project title */}
        <a
          href="/projects/devatlas"
          className="group mt-2 inline-flex items-center gap-3"
        >
          <h3 className="text-[36px] font-bold leading-tight tracking-[-1.5px] text-text sm:text-[40px]">
            DevAtlas
          </h3>

          <ArrowUpRight
            size={29}
            className="text-secondary transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>

        {/* Description */}
        <p className="mt-2 max-w-155 text-[15px] leading-[1.65] text-[#524943] sm:text-base">
          A full-stack learning and interview preparation platform
          for developers with notes, code playground, progress
          tracking and interview mode.
        </p>

        {/* Features */}
        <div className="mt-5 flex flex-wrap gap-2">
          {features.map((feature) => (
            <FeaturePill
              key={feature.label}
              icon={feature.icon}
              label={feature.label}
            />
          ))}
        </div>

        {/* Tech stack */}
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="mr-1 text-[13px] font-semibold text-primary">
            Tech Stack
          </span>

          {featuredTech.map((tech) => (
            <TechInline key={tech.name} tech={tech} />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="/projects/devatlas"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#76533F] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary"
          >
            <ExternalLink size={16} />
            View Case Study
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#A68A76] bg-white px-5 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-[#F8F1EB]"
          >
            <Code2 size={17} />
            View Source
          </a>
        </div>
      </div>

      {/* Right laptop preview */}
      <div className="flex min-w-0 items-center justify-center lg:pl-2">
        <img
          src={devatlasLaptop}
          alt="DevAtlas dashboard displayed on a laptop"
          className="block h-auto w-full max-w-180 object-contain"
          loading="lazy"
        />
      </div>
    </article>
  );
}

// --------------------------------------------------
// Individual project card
// --------------------------------------------------

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#E9E1DA] bg-white/85 p-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[#CDB9A9] sm:p-4">

      {/* Project preview */}
      <a
        href={`/projects/${project.slug}`}
        className="block overflow-hidden rounded-xl bg-[#F6F1EC]"
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="aspect-[2.65/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
        />
      </a>

      {/* Title and case study */}
      <div className="mt-4 flex items-center justify-between gap-2">

        <a
          href={`/projects/${project.slug}`}
          className="group/title flex min-w-0 items-center gap-1.5"
        >
          <h3 className="truncate text-[19px] font-bold tracking-[-0.5px] text-text sm:text-[21px]">
            {project.title}
          </h3>

          <ArrowUpRight
            size={17}
            className="shrink-0 text-secondary transition-transform duration-200 group-hover/title:-translate-y-1 group-hover/title:translate-x-1"
          />
        </a>

        <a
          href={`/projects/${project.slug}`}
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5E9E1] px-3 py-1.5 text-[11px] font-semibold text-[#5C3E2C] sm:text-xs"
        >
          Case Study
          <ArrowUpRight size={12} />
        </a>
      </div>

      {/* Description */}
      <p className="mt-2 min-h-12 text-[13px] leading-[1.65] text-[#524943] sm:text-sm">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        {project.technologies.map((tech) => (
          <TechInline key={tech.name} tech={tech} />
        ))}
      </div>
    </article>
  );
}

// --------------------------------------------------
// Main projects section
// --------------------------------------------------

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden bg-[#FFFCFA] py-16 sm:py-20 lg:py-24"
    >

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-100 w-100 rounded-full bg-[#F7EDE5]/50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-64 -left-40 -z-10 h-105 w-150 rounded-full bg-[#F5EAE1]/50 blur-3xl" />

      <div className="mx-auto w-full max-w-375 px-5 sm:px-8 lg:px-14">

        {/* Section heading */}
        <header className="mb-8 sm:mb-9">

          <div className="flex items-center gap-5">
            <span className="text-xs font-bold tracking-[0.25em] text-primary">
              PROJECTS
            </span>

            <span className="h-0.5 w-15 bg-secondary" />
          </div>

          <h2 className="mt-2 text-4xl font-semibold tracking-[-0.045em] text-text sm:text-5xl">
            My <span className="text-secondary">Projects</span>
          </h2>

          <p className="mt-3 max-w-162.5 text-[15px] leading-[1.65] text-[#524943] sm:text-base">
            A collection of real-world projects that showcase my
            skills in building scalable, performant and
            user-centric applications.
          </p>
        </header>

        {/* Featured DevAtlas */}
        <FeaturedProject />

        {/* Other projects */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
