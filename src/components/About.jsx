
import {
  Code2,
  GraduationCap,
  Rocket,
  Target,
  BriefcaseBusiness,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive interfaces and backend APIs using the MERN stack.",
  },
  {
    icon: Rocket,
    title: "Real-World Projects",
    description:
      "Turning ideas into practical applications with authentication, APIs and database integration.",
  },
  {
    icon: Target,
    title: "Problem Solving",
    description:
      "Strengthening programming fundamentals, DSA and writing maintainable code.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Focus",
    description:
      "Preparing for software development opportunities through consistent learning and project work.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 sm:py-28"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-brand-purple/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand-purple">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About <span className="text-brand-purple">Me</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-zinc-500">
            My journey in computer science, the technologies I work with,
            and the kind of software engineer I aim to become.
          </p>
        </div>

        {/* Main content */}
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Introduction */}
          <div>
            <h3 className="text-xl font-semibold sm:text-2xl">
              Building useful things with code.
            </h3>

            <div className="mt-5 space-y-5 text-base leading-8 text-zinc-500">
              <p>
                I'm Babloo Kumar, a Computer Science and Engineering
                student interested in full-stack web development and
                building practical software solutions.
              </p>

              <p>
                I work with JavaScript, React, Node.js, Express and
                MongoDB. I enjoy connecting frontend experiences with
                backend services, designing REST APIs and implementing
                features such as authentication and database operations.
              </p>

              <p>
                Through projects like UniSolve and Quick EMS, I'm
                developing my ability to structure applications, solve
                development problems and write cleaner, more maintainable
                code.
              </p>
            </div>

            {/* Education summary */}
            <div className="mt-8 rounded-2xl border border-zinc-500/20 bg-zinc-500/5 p-5 transition hover:border-brand-purple/40">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-purple/10 p-3 text-brand-purple">
                  <GraduationCap size={25} />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Education
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    B.Tech in Computer Science & Engineering
                  </p>

                  <p className="text-sm text-zinc-400">
                    Expected graduation: 2027
                  </p>

                  <div className="mt-3 border-t border-zinc-500/15 pt-3">
                    <p className="text-sm leading-6 text-zinc-500">
                      Diploma in Computer Science & Engineering
                    </p>

                    <p className="text-sm text-zinc-400">
                      Government Polytechnic, Darbhanga · 2024
                    </p>

                    <div className="mt-3 border-t border-zinc-500/15 pt-3">
                    <p className="text-sm leading-6 text-zinc-500">
                     Matriculation
                    </p>

                    <p className="text-sm text-zinc-400">
                      Thakur Ram Mathura Prasad High School, Ghorasahan · 2020
                    </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-zinc-500/15 bg-zinc-500/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-glow"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-brand-purple/10 p-3 text-brand-purple transition group-hover:bg-brand-purple group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
