import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { about } from "../data/content.js";

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About Me" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal delay={0.1} className="glass-card p-8 shadow-card">
            <p className="text-base leading-relaxed text-text-secondary">{about.intro}</p>
          </Reveal>

          <Reveal delay={0.2} className="glass-card divide-y divide-white/5 p-2 shadow-card">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex items-center justify-between px-6 py-4">
                <span className="text-sm text-text-secondary">{fact.label}</span>
                <span className="text-sm font-medium text-text-main">{fact.value}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
