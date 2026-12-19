import { Award } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { certifications } from "../data/content.js";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad bg-bg-secondary/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Certifications" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal
              key={cert.title}
              delay={i * 0.06}
              className="glass-card flex items-start gap-4 p-6 shadow-card"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-accent-cyan/20 text-accent-cyan">
                <Award size={18} />
              </span>
              <div>
                <h3 className="text-sm font-medium leading-snug text-text-main">{cert.title}</h3>
                <p className="mt-1 text-xs text-text-secondary">{cert.issuer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
