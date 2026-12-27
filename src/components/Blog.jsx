
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Code2,
  Layers3,
} from "lucide-react";

const articles = [
  {
    id: 1,
    category: "JavaScript",
    title: "My JavaScript Learning Journey",
    description:
      "Key concepts I learned while strengthening my JavaScript fundamentals, from ES6+ features to building practical projects.",
    date: "Learning Journey",
    readTime: "5 min read",
    icon: Code2,
    link: "",
    tags: ["JavaScript", "ES6+", "Web Development"],
  },
  {
    id: 2,
    category: "Projects",
    title: "Building Real-World MERN Applications",
    description:
      "My approach to developing full-stack applications using React, Node.js, Express and MongoDB, with a focus on practical problem-solving.",
    date: "Project Development",
    readTime: "6 min read",
    icon: Layers3,
    link: "",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    category: "Career",
    title: "Documenting My Developer Journey",
    description:
      "Sharing what I learn, the challenges I solve and the progress I make while preparing for a career in software development.",
    date: "Career Growth",
    readTime: "4 min read",
    icon: BookOpen,
    link: "",
    tags: ["Learning", "Consistency", "Career"],
  },
];

function Blog() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-2 text-sm font-medium text-purple-300">
            <BookOpen size={16} />
            Knowledge & Insights
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Blog
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Notes from my learning journey, practical development experience
            and lessons from building software projects.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => {
            const Icon = article.icon;

            return (
              <article
                key={article.id}
                className="group flex flex-col rounded-2xl border border-zinc-500/20 bg-zinc-500/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-glow"
              >
                {/* Article Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300 transition-colors group-hover:bg-purple-500/20">
                  <Icon size={24} />
                </div>

                {/* Category */}
                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-brand-purple">
                  {article.category}
                </p>

                {/* Title */}
                <h3 className="mt-3 text-xl font-bold leading-snug text-zinc-100 transition-colors group-hover:text-purple-300">
                  {article.title}
                </h3>

                {/* Description */}
                <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                  {article.description}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-zinc-500/20 bg-zinc-500/5 px-2.5 py-1.5 text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-500/15 pt-5">
                  <span className="flex items-center gap-2 text-xs text-zinc-500">
                    <CalendarDays size={14} />
                    {article.date}
                  </span>

                  {article.link ? (
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-300 transition-colors hover:text-cyan-300"
                    >
                      Read More
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500">
                      Coming Soon
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Blog;
