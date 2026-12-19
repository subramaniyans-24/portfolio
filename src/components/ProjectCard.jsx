import { Github, CircleDot, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function ProjectCard({ project, delay = 0 }) {
  if (project.featured) {
    return (
      <Reveal delay={delay} className="glass-card col-span-full overflow-hidden p-8 shadow-glow sm:p-10">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent-cyan">
            Flagship Project
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-text-secondary">
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-2xl font-semibold text-text-main sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-accent-cyan">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {project.objectives.map((obj) => (
            <div key={obj.text} className="flex items-center gap-2 text-sm">
              {obj.done ? (
                <CheckCircle2 size={16} className="shrink-0 text-accent-cyan" />
              ) : (
                <CircleDot size={16} className="shrink-0 text-text-secondary" />
              )}
              <span className={obj.done ? "text-text-main" : "text-text-secondary"}>
                {obj.text}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs text-text-secondary"
            >
              {t}
            </span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-text-main transition-colors hover:bg-white/10"
        >
          <Github size={16} /> View on GitHub
        </a>
      </Reveal>
    );
  }

  return (
    <Reveal
      delay={delay}
      className="glass-card group flex flex-col p-6 shadow-card transition-transform hover:-translate-y-1"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-cyan/20 font-display text-sm font-semibold text-accent-cyan">
        {project.title
          .split(" ")
          .slice(0, 2)
          .map((w) => w[0])
          .join("")}
      </div>
      <h3 className="font-display text-lg font-semibold text-text-main">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-text-secondary"
          >
            {t}
          </span>
        ))}
      </div>
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-cyan opacity-80 transition-opacity group-hover:opacity-100"
      >
        <Github size={16} /> View on GitHub
      </a>
    </Reveal>
  );
}
