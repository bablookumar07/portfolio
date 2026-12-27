
import { GraduationCap, CalendarDays, Award } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Global Group of Institutes, Punjab Technical University",
    duration: "2024 – 2027",
    score: "CGPA: 8.3",
    description:
      "Pursuing a Bachelor's degree in Computer Science and Engineering, with a focus on programming, software development, data structures and core computer science subjects.",
    subjects: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
  {
    degree: "Diploma in Computer Science & Engineering",
    institution: "Government Polytechnic, Darbhanga",
    duration: "2021 – 2024",
    score: "CGPA: 8.54",
    description:
      "Completed a diploma in Computer Science and Engineering, developing foundational knowledge of programming, databases and computer systems.",
    subjects: ["C Programming", "Java", "Database Basics"],
  },
  {
    degree: "Matriculation — Class 10",
    institution: "TRMP High School, Ghorasahan",
    duration: "2020",
    score: "82%",
    description:
      "Completed secondary education with a strong foundation in mathematics, science and core academic subjects.",
    subjects: ["Mathematics", "Science", "Problem Solving"],
  },
];

function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-2 text-sm font-medium text-purple-300">
            <GraduationCap size={17} />
            Academic Background
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            My academic journey and the foundation behind my technical skills
            and software development career.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <article
              key={item.degree}
              className="group rounded-2xl border border-zinc-500/20 bg-zinc-500/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-glow sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300">
                  <GraduationCap size={24} />
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-zinc-500/20 bg-zinc-500/5 px-3 py-1.5 text-xs text-zinc-300">
                  <CalendarDays size={14} />
                  {item.duration}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold leading-snug text-zinc-100">
                {item.degree}
              </h3>

              <p className="mt-3 text-sm font-medium leading-6 text-cyan-300">
                {item.institution}
              </p>

              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {item.description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-purple-300">
                <Award size={17} />
                {item.score}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-500/15 pt-5">
                {item.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-lg border border-zinc-500/20 bg-zinc-500/5 px-3 py-1.5 text-xs text-zinc-300"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
