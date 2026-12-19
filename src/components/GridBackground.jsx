export default function GridBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-bg" aria-hidden="true">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black_40%,transparent_100%)]" />
      <div className="absolute top-[-10%] left-[10%] h-[420px] w-[420px] rounded-full bg-accent/20 blur-[140px]" />
      <div className="absolute top-[20%] right-[5%] h-[360px] w-[360px] rounded-full bg-accent-cyan/10 blur-[140px]" />
    </div>
  );
}
