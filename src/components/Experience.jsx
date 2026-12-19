import { Briefcase, Trophy } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { experience, activities } from "../data/content.js";

export default function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Experience & Activities" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="glass-card p-7 shadow-card">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-cyan/20 text-accent-cyan">
                <Briefcase size={18} />
              </span>
              <div>
                <h3 className="font-display font-medium text-text-main">{experience.role}</h3>
                <p className="text-xs text-text-secondary">{experience.org}</p>
              </div>
            </div>
            <ul className="space-y-2 pl-1 text-sm leading-relaxed text-text-secondary">
              {experience.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="glass-card p-7 shadow-card">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-cyan/20 text-accent-cyan">
                <Trophy size={18} />
              </span>
              <h3 className="font-display font-medium text-text-main">Activities</h3>
            </div>
            <ul className="space-y-2 pl-1 text-sm leading-relaxed text-text-secondary">
              {activities.map((activity) => (
                <li key={activity} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                  {activity}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
