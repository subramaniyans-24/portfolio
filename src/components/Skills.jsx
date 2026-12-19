import { Code2, BrainCircuit, Database, Wrench, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { skillGroups } from "../data/content.js";

const icons = {
  Programming: Code2,
  "AI / Machine Learning": BrainCircuit,
  Data: Database,
  Tools: Wrench,
  "Other Interests": Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-bg-secondary/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Technical Skills"
          subtitle="Tools and concepts I use to build, train, and ship AI/ML projects."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.category] ?? Code2;
            return (
              <Reveal key={group.category} delay={i * 0.08} className="glass-card p-6 shadow-card">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-cyan/20 text-accent-cyan">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display font-medium text-text-main">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-xs text-text-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
