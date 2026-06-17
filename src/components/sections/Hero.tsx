import { useEffect, useState } from "react";
import { Calendar, MapPin, Flag, ArrowDown } from "lucide-react";
import { EVENT } from "@/config/event";

const Countdown = ({ iso }: { iso: string }) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!iso) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [iso]);

  const target = iso ? new Date(iso).getTime() : NaN;
  if (!iso || isNaN(target)) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/20 px-4 py-2 font-body text-sm text-secondary">
        <Calendar className="h-4 w-4 text-primary" /> Dates to be announced
      </span>
    );
  }

  const diff = Math.max(0, target - now);
  const units = [
    { v: Math.floor(diff / 86_400_000), l: "days" },
    { v: Math.floor((diff % 86_400_000) / 3_600_000), l: "hrs" },
    { v: Math.floor((diff % 3_600_000) / 60_000), l: "min" },
    { v: Math.floor((diff % 60_000) / 1_000), l: "sec" },
  ];
  return (
    <div className="flex items-center gap-3">
      {units.map((u) => (
        <div key={u.l} className="flex flex-col items-center rounded-xl border border-border/60 bg-muted/20 px-4 py-2">
          <span className="font-display text-2xl text-foreground">{String(u.v).padStart(2, "0")}</span>
          <span className="font-body text-xs uppercase tracking-widest text-secondary">{u.l}</span>
        </div>
      ))}
    </div>
  );
};

const Hero = () => (
  <section id="top" className="relative overflow-hidden">
    {/* background */}
    <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
    <div
      className="pointer-events-none absolute -top-40 right-[-10%] h-[600px] w-[600px] rounded-full opacity-30 blur-[120px]"
      style={{ background: "radial-gradient(circle, hsl(var(--dimenso-orange)) 0%, transparent 70%)" }}
    />
    <div
      className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full opacity-20 blur-[120px]"
      style={{ background: "radial-gradient(circle, hsl(var(--dimenso-cyan)) 0%, transparent 70%)" }}
    />

    <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-6 py-24 md:py-36">
      <span className="inline-block self-start rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {EVENT.org} · Hiring Challenge
      </span>

      <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-7xl">
        {EVENT.role}
        <span className="text-primary"> Hackathon</span>
      </h1>

      <p className="mt-7 max-w-3xl font-body text-lg font-light leading-relaxed text-secondary md:text-2xl">
        {EVENT.mission}
      </p>

      {/* fact chips */}
      <div className="mt-8 flex flex-wrap gap-3">
        {EVENT.format.map((f) => (
          <span key={f} className="rounded-full border border-border/60 bg-muted/20 px-4 py-2 font-body text-sm text-foreground">
            {f}
          </span>
        ))}
      </div>

      {/* event meta + countdown */}
      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
        <Countdown iso={EVENT.kickoffISO} />
        <div className="flex flex-wrap gap-x-8 gap-y-3 font-body text-sm text-secondary">
          <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> {EVENT.kickoffLabel}</span>
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {EVENT.location}</span>
          <span className="inline-flex items-center gap-2"><Flag className="h-4 w-4 text-primary" /> Deadline: {EVENT.deadlineLabel}</span>
        </div>
      </div>

      <div className="mt-12">
        <a
          href="#mission"
          className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-6 py-3 font-body text-base font-semibold text-primary transition-colors hover:bg-primary/20"
        >
          Read the brief <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
