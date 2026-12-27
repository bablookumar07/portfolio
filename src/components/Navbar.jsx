
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Sun,
  Moon,
  Download,
  ChevronDown,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [progress, setProgress] = useState(0);

  // Track page scroll progress
  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollableHeight > 0
          ? (window.scrollY / scrollableHeight) * 100
          : 0;

      setProgress(percentage);
    };

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    updateProgress();

    return () =>
      window.removeEventListener("scroll", updateProgress);
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle(
      "light-theme",
      theme === "light"
    );

    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // Close menu with Escape key
  useEffect(() => {
    const closeMenuWithEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeMenuWithEscape);

    return () =>
      window.removeEventListener("keydown", closeMenuWithEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <nav className="border-b border-white/10 bg-zinc-950/85 shadow-lg shadow-black/5 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">

            {/* Brand */}
            <a
              href="#home"
              onClick={closeMenu}
              className="flex shrink-0 items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue text-lg font-extrabold text-white shadow-glow">
                B
              </span>

              <span className="hidden sm:block">
                <span className="block font-bold text-white">
                  Babloo Kumar
                </span>
                <span className="block text-xs text-zinc-400">
                  Software Engineer/Full-Stack Developer
                </span>
              </span>
            </a>

            {/* Actions */}
            <div className="flex items-center gap-2">

              {/* Dropdown menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((open) => !open)}
                  aria-expanded={menuOpen}
                  aria-controls="portfolio-menu"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-brand-purple/50 hover:bg-white/10 sm:px-4"
                >
                  {menuOpen ? (
                    <X size={18} />
                  ) : (
                    <Menu size={18} />
                  )}

                  <span>Menu</span>

                  <ChevronDown
                    size={15}
                    className={`transition-transform ${
                      menuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {menuOpen && (
                  <div
                    id="portfolio-menu"
                    className="absolute right-0 top-full mt-3 w-60 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/95 p-2 shadow-2xl shadow-black/40 backdrop-blur-xl"
                  >
                    <p className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                      Navigation
                    </p>

                    {navLinks.map((link, index) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={closeMenu}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-300 transition hover:bg-brand-purple/15 hover:text-white"
                      >
                        <span className="w-5 text-xs text-brand-purple">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {link.label}
                      </a>
                    ))}

                    {/* Mobile Dropdown Resume */}
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="mt-2 flex items-center gap-3 rounded-lg bg-gradient-to-r from-brand-purple to-brand-blue px-3 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      <Download size={18} />
                      View Resume
                    </a>
                  </div>
                )}
              </div>

              {/* Theme toggle */}
              <button
                type="button"
                onClick={() =>
                  setTheme((current) =>
                    current === "dark" ? "light" : "dark"
                  )
                }
                aria-label={`Switch to ${
                  theme === "dark" ? "light" : "dark"
                } theme`}
                title="Toggle theme"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-zinc-200 transition hover:bg-white/10"
              >
                {theme === "dark" ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}
              </button>

              {/* Resume Button - Desktop and Mobile */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue px-3 py-3 text-xs font-semibold text-white shadow-glow transition hover:-translate-y-0.5 sm:gap-2 sm:px-4 sm:text-sm"
              >
                <Download size={16} />
                <span>Resume</span>
              </a>

            </div>
          </div>
        </nav>

        {/* Scroll progress bar */}
        <div
          className="h-[3px] w-full bg-white/5"
          role="progressbar"
          aria-label="Page scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="h-full bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>
    </>
  );
}

export default Navbar;
