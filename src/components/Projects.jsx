
import { useMemo, useState } from "react";
import {
  FolderGit2,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import ProjectCard from "./ProjectCard.jsx";
import { projects, projectCategories } from "../data/projects";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28"
    >
      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-brand-purple/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-purple/20 bg-brand-purple/5 px-4 py-2 text-sm text-brand-purple">
            <FolderGit2 size={16} />
            My Work & Experiments
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Projects I've{" "}
            <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
              Built
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-zinc-500">
            From frontend experiments to complete full-stack applications,
            explore the projects behind my development journey.
          </p>
        </div>

        {/* Project count */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-sm text-zinc-500">
            Showing{" "}
            <span className="font-semibold text-zinc-300">
              {filteredProjects.length}
            </span>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>

          <div className="hidden items-center gap-2 text-xs text-zinc-500 sm:flex">
            <Sparkles size={14} className="text-brand-purple" />
            All Projects
          </div>
        </div>

        {/* Category filters */}
        <div
          className="mb-9 flex flex-wrap gap-2"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const selected = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={selected}
                className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition duration-200 ${
                  selected
                    ? "border-brand-purple bg-brand-purple text-white shadow-glow"
                    : "border-zinc-500/20 bg-zinc-500/5 text-zinc-400 hover:border-brand-purple/40 hover:text-zinc-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project gallery */}
        {filteredProjects.length > 0 ? (
          <div className="grid gap-7 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-zinc-500/20 p-10 text-center">
            <p className="text-zinc-400">
              No projects found in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-4 text-sm font-semibold text-brand-purple hover:text-brand-blue"
            >
              View all projects
            </button>
          </div>
        )}

        {/* GitHub profile CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href="https://github.com/bablookumar07"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl border border-brand-purple/30 px-6 py-3 font-semibold text-brand-purple transition duration-300 hover:-translate-y-0.5 hover:bg-brand-purple/10"
          >
            <FaGithub size={19} />
            Explore All Repositories
            <FaExternalLinkAlt size={13} />
          </a>
        </div>

        {/* Helpful note */}
        <p className="mt-5 text-center text-xs leading-6 text-zinc-500">
          Explore individual project demos and source code using the links
          on each card.
        </p>
      </div>
    </section>
  );
}

export default Projects;
