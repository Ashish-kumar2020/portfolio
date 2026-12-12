
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Container from "../ui/Container";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/95 backdrop-blur-md">
      <Container>
        <nav className="relative flex h-20 items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="text-2xl font-bold tracking-tight text-primary"
          >
            ashish.
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Resume */}
          <a
            href="/resume.pdf"
            download
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-secondary sm:inline-flex"
          >
            <Download size={16} />
            Resume
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-full p-2 text-primary hover:bg-surface md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Mobile navigation */}
          {menuOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 flex flex-col gap-1 rounded-xl border border-border bg-white p-4 shadow-sm md:hidden">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-text-secondary hover:bg-surface hover:text-primary"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="/resume.pdf"
                download
                onClick={closeMenu}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          )}
        </nav>
      </Container>
    </header>
  );
}
