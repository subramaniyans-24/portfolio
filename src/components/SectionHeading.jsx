import Reveal from "./Reveal.jsx";

export default function SectionHeading({ title, subtitle }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-text-main sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-text-secondary">{subtitle}</p>}
    </Reveal>
  );
}
