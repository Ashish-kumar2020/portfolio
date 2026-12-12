import { ArrowUpRight } from "lucide-react";
import { SiGithub, SiLinkerd, SiX } from "react-icons/si";
import Container from "../ui/Container";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  { label: "DevAtlas", href: "#projects" },
  { label: "StreamVibe", href: "#projects" },
  { label: "Amazon Clone Lite", href: "#projects" },
  { label: "PixiJS Slot Game", href: "#projects" },
];

const resources = [
  { label: "Resume (PDF)", href: "/resume.pdf" },
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "LeetCode", href: "https://leetcode.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container>
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="text-3xl font-bold text-primary">
              ashish.
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-text-secondary">
              Frontend Engineer transitioning into Full-Stack AI Engineering.
              Building performant, scalable and user-focused applications.
            </p>

            <div className="mt-6 flex gap-4">
              <a href="https://github.com" aria-label="GitHub">
                <SiGithub size={20} />
              </a>

              <a href="https://linkedin.com" aria-label="LinkedIn">
                <SiLinkerd size={20} />
              </a>

              <a href="https://x.com" aria-label="X">
                <SiX size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-primary">Navigation</h3>
            <ul className="mt-5 space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-text-secondary transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-semibold text-primary">Projects</h3>
            <ul className="mt-5 space-y-4">
              {projects.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center gap-1 text-sm text-text-secondary hover:text-primary"
                  >
                    {item.label}
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-primary">Resources</h3>
            <ul className="mt-5 space-y-4">
              {resources.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="text-sm text-text-secondary hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-primary">Let's connect</h3>
            <p className="mt-5 text-sm leading-7 text-text-secondary">
              Have a project in mind or an interesting opportunity? Let's talk.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm text-white hover:bg-secondary"
            >
              Get in touch
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-border py-6 text-xs text-text-secondary sm:flex-row">
          <p>
            © {new Date().getFullYear()} Ashish Kumar Singh. All rights
            reserved.
          </p>

          <p>Built with React, TypeScript & Tailwind CSS.</p>

          <a
            href="#home"
            className="font-medium text-primary hover:text-secondary"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
