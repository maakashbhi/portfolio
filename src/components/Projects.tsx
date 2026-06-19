import SectionHeader from "./SectionHeader";
import { projects, siteConfig } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader comment="// portfolio" title="PROJECTS" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col rounded-xl border border-white/10 bg-[#111827]/50 p-6 transition-all hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <span className="mb-4 text-3xl">{project.icon}</span>
              <h3 className="mb-2 text-lg font-semibold text-white group-hover:text-cyan-400">
                {project.title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-cyan-500/10 px-2 py-1 font-mono text-xs text-cyan-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-cyan-500/50 hover:text-cyan-400"
          >
            View All on GitHub
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
