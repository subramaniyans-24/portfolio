import { motion } from "framer-motion";
import { Github, Linkedin, Download, ArrowRight } from "lucide-react";
import TypingText from "./TypingText.jsx";
import { profile, typingRoles } from "../data/content.js";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center section-pad pt-32 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-4 text-sm font-medium text-accent-cyan"
          >
            Hi, I&apos;m {profile.name}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            custom={1}
            initial="hidden"
            animate="show"
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-text-main sm:text-5xl lg:text-6xl"
          >
            Aspiring AI/ML Engineer
            <br />
            building intelligent solutions
            <br />
            for real-world problems.
          </motion.h1>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-6 h-8 text-xl font-medium sm:text-2xl"
          >
            <TypingText words={typingRoles} />
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary"
          >
            Final-year CSE (AI &amp; ML) student at Sethu Institute of Technology, focused on
            machine learning, computer vision, and building practical software that solves
            everyday problems.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-accent/90"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-text-main transition-transform hover:-translate-y-0.5 hover:bg-white/10"
            >
              Explore Projects <ArrowRight size={16} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-text-main"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-text-secondary transition-colors hover:border-accent-cyan/50 hover:text-text-main"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent/30 to-accent-cyan/20 blur-2xl" />
          {/* Replace this placeholder with your own photo: put the file at
              public/profile.jpg and swap this div for an <img src="/profile.jpg" ... /> */}
          <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-card shadow-card sm:h-72 sm:w-72">
            <span className="font-display text-6xl font-semibold text-text-secondary">
              {profile.initials}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
