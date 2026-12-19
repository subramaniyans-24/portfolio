import { GraduationCap } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { education } from "../data/content.js";

export default function Education() {
  return (
    <section id="education" className="section-pad bg-bg-secondary/40">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Education" />
        <ol className="relative border-l border-white/10 pl-8">
          {education.map((item, i) => (
            <Reveal as="li" key={item.period} delay={i * 0.1} className="mb-10 last:mb-0">
              <span className="absolute -left-[9px] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-cyan">
                <GraduationCap size={10} className="text-bg" />
              </span>
              <p className="text-xs font-medium text-accent-cyan">{item.period}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-text-main">
                {item.degree}
              </h3>
              <p className="text-sm text-text-secondary">
                {item.institution} &middot; {item.detail}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
