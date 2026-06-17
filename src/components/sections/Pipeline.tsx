import { Glasses, ScanEye, Workflow, Brain, Bot, ArrowRight, ArrowDown } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const NODES = [
  { icon: Glasses, label: "Smart glasses", sub: "RGB + IMU", core: false },
  { icon: ScanEye, label: "Perception & Data", sub: "trajectories in a stable frame", core: true },
  { icon: Workflow, label: "Retargeting", sub: "human → humanoid", core: false },
  { icon: Brain, label: "Imitation policy", sub: "learn from demos", core: false },
  { icon: Bot, label: "Simulation", sub: "Unitree in MuJoCo", core: false },
];

const Pipeline = () => (
  <Section
    id="pipeline"
    eyebrow="The Pipeline"
    title="From a head-cam clip to a humanoid in sim"
    intro="The full path, end to end. Most candidates go deepest on the first cyan stage — that's the core — and credibly plan the rest."
  >
    <Reveal>
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {NODES.map((n, i) => (
          <div key={n.label} className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row">
            <div
              className={`flex w-full flex-col items-center gap-3 rounded-2xl border p-6 text-center ${
                n.core
                  ? "border-dimenso-cyan/40 bg-dimenso-cyan/[0.08]"
                  : "border-border/60 bg-muted/15"
              }`}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl border ${
                  n.core ? "border-dimenso-cyan/30 bg-dimenso-cyan/15" : "border-primary/25 bg-primary/12"
                }`}
              >
                <n.icon className={`h-7 w-7 ${n.core ? "text-dimenso-cyan" : "text-primary"}`} />
              </div>
              <div>
                <p className="font-display text-lg leading-tight text-foreground">{n.label}</p>
                <p className="mt-1 font-body text-xs text-secondary">{n.sub}</p>
              </div>
              {n.core && (
                <span className="rounded-full border border-dimenso-cyan/40 bg-dimenso-cyan/10 px-2.5 py-0.5 font-body text-[11px] font-semibold uppercase tracking-widest text-dimenso-cyan">
                  the core · 40%
                </span>
              )}
            </div>
            {i < NODES.length - 1 && (
              <>
                <ArrowRight className="hidden h-6 w-6 shrink-0 text-secondary lg:block" />
                <ArrowDown className="h-5 w-5 shrink-0 text-secondary lg:hidden" />
              </>
            )}
          </div>
        ))}
      </div>
    </Reveal>
  </Section>
);

export default Pipeline;
