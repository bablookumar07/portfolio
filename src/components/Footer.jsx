
import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Heart,
  Code2,
  Mail,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const [currentYear] = useState(() => new Date().getFullYear());

  return (
    <footer className="relative overflow-hidden border-t border-zinc-500/15 bg-zinc-950 px-5 pb-6 pt-12 sm:px-6 sm:pt-16">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Main Footer */}
        <div className="grid gap-10 border-b border-zinc-500/15 pb-10 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2"
              aria-label="Go to homepage"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/20">
                <Code2 size={21} />
              </span>

              <span className="text-xl font-bold tracking-tight text-white">
                Babloo<span className="text-purple-400">Kumar</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-400">
              Full-stack developer passionate about building useful,
              responsive and user-friendly web applications with modern
              technologies.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com/bablookumar07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-500/20 bg-zinc-500/5 text-zinc-300 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/bablookumar2005/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-500/20 bg-zinc-500/5 text-zinc-300 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
              >
                <FaLinkedin size={19} />
              </a>

              <a
                href="mailto:01vaasu2003@gmail.com"
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-500/20 bg-zinc-500/5 text-zinc-300 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
              >
                <Mail size={19} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition hover:text-purple-300"
                  >
                    <ArrowUpRight size={14} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Let's Connect
            </h3>

            <p className="mt-5 text-sm leading-7 text-zinc-400">
              Have an opportunity, a project idea, or want to discuss
              technology? Let's connect.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Get In Touch
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-zinc-500">
            © {currentYear} Babloo Kumar. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
            Made with <Heart size={13} className="fill-pink-500 text-pink-500" />{" "}
            and <Code2 size={13} className="text-purple-400" /> by Babloo Kumar
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-500/20 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:border-purple-400/40 hover:text-purple-300"
          >
            Back to Top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
