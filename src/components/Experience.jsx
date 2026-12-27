
import { BriefcaseBusiness, GraduationCap, CalendarDays, ArrowUpRight } from "lucide-react";

const experiences = [
  {
    type: "Training",
    title: "MERN Stack Industrial Training",
    organization: "Solitaire Infosys, Mohali",
    duration: "45 Days",
    description:
      "Gained practical exposure to full-stack web development and the MERN technology stack.",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    icon: BriefcaseBusiness,
  },
 {
  type: "Training",
  title: "MERN Stack Training cum Internship",
  organization: "QSpiders Noida Software Testing & Development Center, Noida",
  duration: "6 Months",
  description:
    "Developed practical skills in full-stack web development through hands-on learning with the MERN stack. Worked with React.js to build user interfaces, Node.js and Express.js to develop backend APIs, and MongoDB to manage application data. Strengthened understanding of REST APIs, application development workflows, and modern web technologies.",
  skills: [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js",
    "REST APIs",
    "JavaScript",
  ],
  icon: BriefcaseBusiness,
},
 
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-purple/10 blur-[100px]" />

      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-2 text-sm font-medium text-purple-300">
            <BriefcaseBusiness size={16} />
            My Journey
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Experience 
            
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            My learning journey, technical training and academic background
            that continue to shape my software development skills.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-8 left-[15px] top-8 w-px bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500 sm:left-[19px]" />

          <div className="space-y-8">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="relative pl-12 sm:pl-16">
                  {/* Timeline Icon */}
                  <div className="absolute left-0 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-purple-400/40 bg-zinc-950 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.15)] sm:h-10 sm:w-10">
                    <Icon size={18} />
                  </div>

                  {/* Experience Card */}
                  <div className="rounded-2xl border border-zinc-500/20 bg-zinc-500/[0.04] p-5 transition-all duration-300 hover:border-brand-purple/40 hover:bg-zinc-500/[0.07] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-brand-purple/30 bg-brand-purple/10 px-3 py-1 text-xs font-semibold text-purple-300">
                        {item.type}
                      </span>

                      <span className="inline-flex items-center gap-2 text-xs text-zinc-400 sm:text-sm">
                        <CalendarDays size={15} />
                        {item.duration}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-zinc-100 sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-cyan-300">
                      {item.organization}
                    </p>

                    <p className="mt-4 text-sm leading-7 text-zinc-400">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-zinc-500/20 bg-zinc-500/5 px-3 py-1.5 text-xs text-zinc-300"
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
        </div>
      </div>
    </section>
  );
}

export default Experience;
