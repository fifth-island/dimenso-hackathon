import { Timer, Cpu, Sparkles, Package, ShieldCheck } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const RULES = [
  {
    icon: Timer,
    title: "~4h 30m, solo",
    body: "Build time is followed by a 30-minute presentation block. Environment setup happens inside the build window — move fast on plumbing, don't over-invest in setup.",
  },
  {
    icon: Cpu,
    title: "CPU / laptop only",
    body: "We do NOT expect a trained policy. We expect a credible training plan; a tiny demo overfit to one clip is a nice-to-have, not a requirement.",
  },
  {
    icon: Sparkles,
    title: "AI assistants encouraged",
    body: "Claude, Copilot, etc. are allowed and encouraged — we want to see how you direct tools. Cite what you used.",
  },
  {
    icon: Package,
    title: "Open-source is fair game",
    body: "Don't reinvent hand tracking from scratch. Integrate, justify, and credit external models and tools.",
  },
  {
    icon: ShieldCheck,
    title: "Be factual",
    body: "Back claims with a citation or your own measured result. Over-claiming hurts your score more than admitting “I didn't get to this.”",
  },
];

const Rules = () => (
  <Section id="rules" eyebrow="Constraints & expectations" title="The ground rules.">
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {RULES.map((r, i) => (
        <Reveal key={r.title} delay={i * 0.06}>
          <div className="flex h-full flex-col rounded-2xl border border-border/60 bg-muted/15 p-6 backdrop-blur-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/12">
              <r.icon className="h-6 w-6 text-primary" />
            </div>
            <p className="mt-4 font-display text-lg text-foreground">{r.title}</p>
            <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-secondary">{r.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Rules;
