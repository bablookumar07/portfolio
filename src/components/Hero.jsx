
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const roles = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "Software Engineer",
  "Open Source Contributor",
];

// Continuous letter-by-letter typing effect
function useTypingEffect(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let delay = isDeleting ? 45 : 100;

    if (!isDeleting && text === currentWord) {
      delay = 1200;
    } else if (isDeleting && text === "") {
      delay = 350;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else if (isDeleting) {
        setText(currentWord.substring(0, text.length - 1));
      } else {
        setText(currentWord.substring(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words]);

  return text;
}

function Hero() {
  const animatedRole = useTypingEffect(roles);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-6 sm:pt-32"
      style={{
        backgroundImage: "url('/images/coding-background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Softer, blurred coding background */}
<div
  aria-hidden="true"
  className="absolute inset-0 bg-zinc-950/85 backdrop-blur-[3px]"
/>

      {/* Purple and blue background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-brand-purple/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-brand-blue/15 blur-3xl"
      />

      {/* Main two-column layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-10">
        {/* Left: Introduction */}
        <div className="min-w-0">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to Internship & Job Opportunities
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl xl:text-7xl">
            Babloo{" "}
            <span className="bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan bg-clip-text text-transparent">
              Kumar
            </span>
          </h1>

          {/* Animated role */}
          <div
            className="mt-5 min-h-10 text-xl font-semibold text-brand-purple sm:text-3xl"
            aria-live="polite"
          >
            {animatedRole}
            <span
              className="ml-1 inline-block animate-pulse text-brand-cyan"
              aria-hidden="true"
            >
              |
            </span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
            I build modern web applications using React, Node.js, Express
            and MongoDB. I enjoy solving practical problems and creating
            responsive, maintainable user experiences.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue px-5 py-3.5 font-semibold text-white shadow-glow transition duration-300 hover:-translate-y-1 sm:px-6"
            >
              Explore Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 font-semibold text-white transition duration-300 hover:border-brand-purple hover:bg-brand-purple/10 sm:px-6"
            >
              Contact Me
              <Mail size={18} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span className="text-sm text-zinc-400">Connect with me</span>
            

            <a
              href="mailto:01vaasu2003@gmail.com"
              aria-label="Send email"
              className="text-zinc-300 transition hover:scale-110 hover:text-brand-purple"
            >
              <Mail size={22} />
            </a>


            <a
              href="https://github.com/bablookumar07"
              aria-label="View GitHub profile"
              className="text-zinc-300 transition hover:scale-110 hover:text-brand-purple"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/bablookumar2005/"
              aria-label="View LinkedIn profile"
              className="text-zinc-300 transition hover:scale-110 hover:text-brand-purple"
            >
              <FaLinkedin size={22} />
            </a>
          
          </div>

          {/* Scroll indicator */}
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="mt-10 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-brand-purple"
          >
            Scroll to explore
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </div>

        {/* Right: Profile photo */}
        
<div className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-md">
  <div className="rounded-[2rem] bg-gradient-to-br from-brand-purple via-brand-blue to-brand-cyan p-[2px] shadow-glow">
    <div className="overflow-hidden rounded-[calc(2rem-2px)] bg-zinc-900">
      <img
        src="/images/profile.webp"
        alt="Babloo Kumar - Full-Stack Developer"
        className="aspect-[3/4] w-full object-cover object-top"
      />
    </div>
  </div>

  <p className="mt-5 text-center text-sm text-zinc-400">
    Building ideas into reality.
  </p>
</div>

      </div>
    </section>
  );
}

export default Hero;
