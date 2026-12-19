import { useState } from "react";
import { Mail, Linkedin, Github, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { profile } from "../data/content.js";

// This form posts to Formspree (https://formspree.io). Create a free form
// there, then replace FORM_ENDPOINT below with the endpoint it gives you —
// e.g. "https://formspree.io/f/xxxxxxx". Until you do, submissions will
// fail and the form will tell the visitor so, rather than pretending to work.
const FORM_ENDPOINT = "https://formspree.io/f/mgaylbkp";

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();

    if (FORM_ENDPOINT.includes("your-form-id")) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const form = e.target;
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-pad">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-text-main sm:text-4xl">
            Have an interesting idea or opportunity? Let&apos;s connect.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal delay={0.1} className="glass-card space-y-5 p-7 shadow-card">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-main"
            >
              <Mail size={18} className="text-accent-cyan" /> {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-main"
            >
              <Phone size={18} className="text-accent-cyan" /> {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-main"
            >
              <Linkedin size={18} className="text-accent-cyan" /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-text-main"
            >
              <Github size={18} className="text-accent-cyan" /> GitHub
            </a>
          </Reveal>

          <Reveal delay={0.2} className="glass-card p-7 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fields.slice(0, 2).map((field) => (
                  <div key={field.name}>
                    <label htmlFor={field.name} className="mb-1.5 block text-xs text-text-secondary">
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      required
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-text-main outline-none transition-colors focus:border-accent-cyan/50"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs text-text-secondary">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-text-main outline-none transition-colors focus:border-accent-cyan/50"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs text-text-secondary">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-text-main outline-none transition-colors focus:border-accent-cyan/50"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-accent/90 disabled:opacity-60"
              >
                <Send size={16} /> {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="flex items-center gap-2 text-sm text-accent-cyan">
                  <CheckCircle2 size={16} /> Message sent — thank you! I&apos;ll get back to you soon.
                </p>
              )}
              {status === "error" && (
                <p className="flex items-start gap-2 text-sm text-amber-400">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  This form needs a Formspree endpoint before it can send messages. Replace
                  FORM_ENDPOINT in src/components/Contact.jsx with your own form URL from
                  formspree.io (free). Meanwhile, you can reach me directly at {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
