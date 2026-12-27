
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
  const hasLiveDemo = Boolean(project.live);
  const hasGithubRepo = Boolean(project.github);

  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-500/20 bg-zinc-500/[0.04] transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-glow">

      {/* Project Image */}
      <div className="relative aspect-video overflow-hidden bg-zinc-900">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        {/* Featured Badge */}
        {project.level === "Featured" && (
          <span className="absolute left-4 top-4 rounded-full border border-purple-400/30 bg-zinc-950/90 px-3 py-1 text-xs font-semibold text-purple-300 backdrop-blur-md">
            Featured Project
          </span>
        )}

        {/* Category Badge */}
        <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-zinc-950/80 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md">
          {project.category}
        </span>
      </div>

      {/* Project Content */}
      <div className="p-6">

        {/* Category */}
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-purple">
          {project.category}
        </p>

        {/* Title */}
        <h3 className="mt-2 text-2xl font-bold text-zinc-100 transition-colors group-hover:text-purple-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-sm leading-7 text-zinc-400">
          {project.description}
        </p>

        {/* Project Features */}
        {project.features?.length > 0 && (
          <ul className="mt-5 space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2"
              >
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-brand-purple"
                />

                <span className="text-sm text-zinc-400">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-zinc-500/20 bg-zinc-500/5 px-3 py-1.5 text-xs font-medium text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-zinc-500/15 pt-5">

          {/* Live Demo Button */}
          {hasLiveDemo ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue px-3 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <ExternalLink size={16} />
              Live Demo
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Add the deployed project URL in projects.js"
              className="inline-flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-zinc-500/20 bg-zinc-500/5 px-3 py-3 text-sm font-semibold text-zinc-500 opacity-70"
            >
              <ExternalLink size={16} />
              Live Demo
            </button>
          )}

          {/* GitHub Repository Button */}
          {hasGithubRepo ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-zinc-500/25 bg-zinc-500/5 px-3 py-3 text-sm font-semibold text-zinc-200 transition-all hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-purple-300"
            >
              <FaGithub size={18} />
              GitHub Repo
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Add the GitHub repository URL in projects.js"
              className="inline-flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-zinc-500/20 bg-zinc-500/5 px-3 py-3 text-sm font-semibold text-zinc-500 opacity-70"
            >
              <FaGithub size={18} />
              GitHub Repo
            </button>
          )}

        </div>

      </div>
    </article>
  );
}

export default ProjectCard;
