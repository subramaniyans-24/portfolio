import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/content.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 px-6 py-10 sm:px-10 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-text-secondary sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-text-main">Designed and built by {profile.name}.</p>
          <p>Turning ideas into intelligent solutions.</p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-text-main"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-text-main"
          >
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-text-main">
            <Mail size={18} />
          </a>
        </div>

        <p>&copy; {year} {profile.name}</p>
      </div>
    </footer>
  );
}
