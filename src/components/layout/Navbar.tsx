import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Container from "../ui/Container";
import { navLinks } from "../../data/data";


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    closeMenu();
  };

  const getLinkClasses = (href: string) =>
    `border-b-2 pb-2 text-sm font-medium transition-colors duration-200 ${
      activeLink === href
        ? "border-[#713F2C] font-semibold text-[#713F2C]"
        : "border-transparent text-text-secondary hover:border-[#713F2C]/50 hover:text-[#713F2C]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/95 backdrop-blur-md">
      <Container>
        <nav className="relative flex h-20 items-center justify-between">
          <a
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="text-2xl font-bold tracking-tight text-primary"
          >
            ashish.
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                aria-current={activeLink === link.href ? "location" : undefined}
                className={getLinkClasses(link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="/resume.pdf"
            download
            className="group hidden items-center gap-2 rounded-full border border-[#713F2C] bg-white px-5 py-3 text-sm font-medium text-[#713F2C] transition-colors hover:bg-[#713F2C] hover:text-white sm:inline-flex"
          >
            <Download
              size={16}
              className="text-[#713F2C] transition-colors group-hover:text-white"
            />
            <span className="transition-colors group-hover:text-white">
              Resume
            </span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-full p-2 text-primary hover:bg-surface md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {menuOpen && (
            <div className="absolute left-0 right-0 top-full mt-2 flex flex-col gap-1 rounded-xl border border-border bg-white p-4 shadow-sm md:hidden">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={
                    activeLink === link.href ? "location" : undefined
                  }
                  className={`rounded-lg px-4 py-3 ${getLinkClasses(link.href)} ${
                    activeLink === link.href ? "bg-surface" : "hover:bg-surface"
                  }`}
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
