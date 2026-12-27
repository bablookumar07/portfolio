
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  GitBranch,
  Layers3,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Monitor,
    accent: "violet",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
      "React Router",
      "Context API",
    ],
  },
  {
    title: "Backend Development",
    description: "Creating APIs, authentication and server-side logic.",
    icon: Server,
    accent: "cyan",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Middleware",
      "Role-Based Access",
    ],
  },
  {
    title: "Databases",
    description: "Managing application data and database operations.",
    icon: Database,
    accent: "emerald",
    skills: ["MongoDB", "Mongoose", "MySQL", "Firebase"],
  },
  {
    title: "Tools & Deployment",
    description: "Developing, testing, collaborating and deploying projects.",
    icon: Wrench,
    accent: "amber",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vercel",
      "Render",
      "Cloudinary",
      "Inngest",
    ],
  },
  {
    title: "Programming & CS Fundamentals",
    description: "Core concepts supporting software development and interviews.",
    icon: Code2,
    accent: "blue",
    skills: [
      "JavaScript",
      "C++",
      "Java",
      "Python",
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const accentStyles = {
  violet: {
    icon: "bg-violet-500/10 text-violet-400",
    border: "hover:border-violet-400/40",
    dot: "bg-violet-400",
    tag: "border-violet-400/15 hover:border-violet-400/40 hover:bg-violet-400/10",
  },
  cyan: {
    icon: "bg-cyan-500/10 text-cyan-400",
    border: "hover:border-cyan-400/40",
    dot: "bg-cyan-400",
    tag: "border-cyan-400/15 hover:border-cyan-400/40 hover:bg-cyan-400/10",
  },
  emerald: {
    icon: "bg-emerald-500/10 text-emerald-400",
    border: "hover:border-emerald-400/40",
    dot: "bg-emerald-400",
    tag: "border-emerald-400/15 hover:border-emerald-400/40 hover:bg-emerald-400/10",
  },
  amber: {
    icon: "bg-amber-500/10 text-amber-400",
    border: "hover:border-amber-400/40",
    dot: "bg-amber-400",
    tag: "border-amber-400/15 hover:border-amber-400/40 hover:bg-amber-400/10",
  },
  blue: {
    icon: "bg-blue-500/10 text-blue-400",
    border: "hover:border-blue-400/40",
    dot: "bg-blue-400",
    tag: "border-blue-400/15 hover:border-blue-400/40 hover:bg-blue-400/10",
  },
};

function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden px-6 py-24 sm:py-28"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-brand-purple/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-purple/20 bg-brand-purple/5 px-4 py-2 text-sm text-brand-purple">
            <Sparkles size={15} />
            My Technical Toolkit
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Skills & <span className="text-brand-purple">Technologies</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-zinc-500">
            The technologies, tools and computer science fundamentals I use
            to develop applications and continue growing as a software
            engineer.
          </p>
        </div>

        
{/* Featured MERN Stack */}
<div className="mb-8 overflow-hidden rounded-2xl border border-brand-purple/25 bg-gradient-to-br from-brand-purple/[0.10] via-zinc-500/[0.03] to-brand-blue/[0.10] p-6 sm:p-8">
  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-purple">
        Core Stack
      </p>

      <h3 className="mt-2 text-2xl font-bold">
        MERN Stack Development
      </h3>

      <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500">
        From building responsive interfaces to creating APIs and
        connecting databases, these are the core technologies behind
        my full-stack projects.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[
        { name: "MongoDB", short: "DB" },
        { name: "Express.js", short: "EX" },
        { name: "React.js", short: "RE" },
        { name: "Node.js", short: "ND" },
      ].map((tech) => (
        <div
          key={tech.name}
          className="flex min-w-28 flex-col items-center gap-2 rounded-xl border border-zinc-500/15 bg-zinc-950/40 px-4 py-4 transition hover:border-brand-purple/40"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-purple/15 text-sm font-bold text-brand-purple">
            {tech.short}
          </span>

          <span className="text-sm font-medium text-zinc-300">
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>


        {/* Skill category cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            const accent = accentStyles[group.accent];

            return (
              <article
                key={group.title}
                className={`group relative overflow-hidden rounded-2xl border border-zinc-500/15 bg-zinc-500/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-glow ${accent.border}`}
              >
                {/* Card decoration */}
                <div
                  aria-hidden="true"
                  className={`absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-3xl transition group-hover:opacity-20 ${accent.dot}`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <div className={`rounded-xl p-3 ${accent.icon}`}>
                      <Icon size={24} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-zinc-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-purple"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {group.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-500">
                    {group.description}
                  </p>

                  <div className="my-5 border-t border-zinc-500/15" />

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border bg-zinc-500/[0.04] px-3 py-2 text-xs font-medium text-zinc-500 transition ${accent.tag}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom message */}
        <div className="mt-10 rounded-2xl border border-brand-purple/20 bg-gradient-to-r from-brand-purple/[0.08] via-transparent to-brand-blue/[0.08] p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-brand-purple/10 p-3 text-brand-purple">
              <Layers3 size={23} />
            </div>

            <div>
              <h3 className="font-semibold">
                Skills backed by practical projects
              </h3>

              <p className="mt-2 text-sm leading-7 text-zinc-500">
                I apply my skills while building projects involving
                frontend interfaces, REST APIs, authentication, databases
                and deployment. Explore my projects to see how these
                technologies work together.
              </p>

              <a
                href="#projects"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple transition hover:text-brand-blue"
              >
                Explore my projects
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
