
import type { ElementType } from "react";

import {
  Monitor,
  Server,
  Sparkles,
  Cloud,
  Code2,
  Layers3,
  Database,
  Network,
  Bot,
  Workflow,
  Activity,
} from "lucide-react";

import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiPixiv,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiRedis,
  SiPrisma,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiLinux,
  SiGit,
  SiPostman,
  SiFigma,
  SiNotion,
  SiSentry,
  SiGrafana,
  SiJest,
  SiVitest,
} from "react-icons/si";

type Skill = {
  name: string;
  icon?: ElementType;
  fallback?: string;
  color?: string;
};

type SkillCategory = {
  title: string;
  description: string;
  icon: ElementType;
  skills: Skill[];
};

const categories: SkillCategory[] = [
  {
    title: "Frontend",
    description:
      "Building responsive, performant and accessible user interfaces.",
    icon: Monitor,
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "PixiJS", icon: SiPixiv, color: "#E91E63" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    ],
  },
  {
    title: "Backend",
    description:
      "Designing scalable APIs and real-time services.",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express", icon: SiExpress, color: "#333333" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
      { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
      { name: "JWT", fallback: "JWT", color: "#8B5CF6" },
    ],
  },
  {
    title: "AI & LLM",
    description:
      "Building intelligent, tool-augmented applications.",
    icon: Sparkles,
    skills: [
      { name: "OpenAI", fallback: "AI", color: "#10A37F" },
      { name: "Ollama", fallback: "OL", color: "#222222" },
      { name: "LangChain", fallback: "LC", color: "#1C8C69" },
      { name: "Vector DB", icon: Database, color: "#715A4A" },
      { name: "RAG", icon: Layers3, color: "#715A4A" },
      { name: "Agents", icon: Bot, color: "#715A4A" },
    ],
  },
  {
    title: "DevOps & Cloud",
    description:
      "Shipping, scaling and maintaining reliable applications.",
    icon: Cloud,
    skills: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
      { name: "AWS", icon: Cloud, color: "#FF9900" },
      { name: "CI/CD", icon: Workflow, color: "#DB4C9B" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#181717" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
    ],
  },
  {
    title: "Engineering",
    description:
      "Core engineering practices for building robust products.",
    icon: Code2,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
      { name: "VS Code", icon: Code2, color: "#007ACC" },
      { name: "Zod", fallback: "Z", color: "#3E67B1" },
      { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
      { name: "Jest", icon: SiJest, color: "#C21325" },
    ],
  },
  {
    title: "Also Working With",
    description:
      "Tools and platforms I use across projects and experimentation.",
    icon: Layers3,
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Notion", icon: SiNotion, color: "#000000" },
      { name: "OpenTelemetry", icon: Activity, color: "#715A4A" },
      { name: "Sentry", icon: SiSentry, color: "#362D59" },
      { name: "Grafana", icon: SiGrafana, color: "#F46800" },
      { name: "WebRTC", icon: Network, color: "#715A4A" },
      { name: "C++", fallback: "C++", color: "#00599C" },
      { name: "Lua", fallback: "LUA", color: "#000080" },
    ],
  },
];

function SkillPill({ skill }: { skill: Skill }) {
  const Icon = skill.icon;

  return (
    <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#E9E1DA] bg-white px-3 py-2 text-[12px] font-medium text-[#292421] transition-all duration-200 hover:border-[#A68A76] hover:bg-[#F8F1EB] sm:text-[13px]">
      {Icon ? (
        <Icon
          size={19}
          className="shrink-0"
          style={{ color: skill.color ?? "#715A4A" }}
        />
      ) : (
        <span
          className="flex h-4.75 min-w-4.75 items-center justify-center rounded-md px-1 text-[9px] font-bold"
          style={{
            color: skill.color ?? "#715A4A",
            backgroundColor: "#EFE7DF",
          }}
        >
          {skill.fallback}
        </span>
      )}

      <span className="whitespace-nowrap">{skill.name}</span>
    </span>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-[#FFFCFA] py-16 sm:py-20 lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center lg:py-12"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-100 w-100 rounded-full bg-[#F7EDE5] opacity-60 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-64 -left-40 -z-10 h-105 w-150 rounded-full bg-[#F5EAE1] opacity-60 blur-3xl" />

      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14">

        {/* Section heading */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-6">
            <span className="text-sm font-bold tracking-[0.25em] text-primary">
              SKILLS
            </span>

            <span className="h-0.5 w-18 bg-secondary" />
          </div>

          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-text sm:text-5xl lg:text-[54px]">
            My Technical{" "}
            <span className="text-secondary">Toolkit</span>
          </h2>

          <p className="mt-3 max-w-212.5 text-base leading-7 text-[#524943] sm:text-lg">
            A practical mix of tools and technologies I use to build
            scalable, high-performance web products and AI-powered
            applications.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {categories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article
                key={category.title}
                className="min-w-0 rounded-[26px] border border-[#E9E1DA] bg-white/65 p-5 transition-colors duration-200 hover:border-[#CDB9A9] sm:p-6"
              >
                {/* Category header */}
                <div className="flex items-center gap-5">
                  <div className="flex h-19 w-19 shrink-0 items-center justify-center rounded-[22px] border border-[#F0E6DE] bg-[#FAF3ED] text-[#71503B]">
                    <CategoryIcon size={38} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[23px] font-semibold leading-tight tracking-[-0.04em] text-text sm:text-[25px]">
                      {category.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-[1.55] text-[#524943]">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Technology pills */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <SkillPill
                      key={skill.name}
                      skill={skill}
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
