import { CheckCircle2 } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const PILLARS = [
  {
    name: "Perception & Data",
    weight: 40,
    core: true,
    body: "You understand the raw data, exploit the IMU (head/camera ego-motion to stabilize hand motion into a table/world frame), extract hand/arm trajectories, and produce a clean, documented, robot-usable dataset. This is the core.",
  },
  {
    name: "Feasibility & Cost / Reasoning",
    weight: 25,
    body: "A realistic plan to reach a working MVP: hardware BOM, compute budget, data-collection needs, timeline, and honest risks. Tradeoffs are argued, not asserted.",
  },
  {
    name: "Imitation Learning (approach)",
    weight: 20,
    body: "A sound plan for learning a policy from this data — chosen method, why, inputs/outputs, how you'd validate. A tiny overfit demo is a bonus, not required.",
  },
  {
    name: "Simulation & Control",
    weight: 15,
    body: "Any concrete step toward simulating the behavior on a Unitree model — even loading the robot and replaying a retargeted trajectory counts.",
  },
];

const Evaluation = () => (
  <Section
    id="evaluation"
    eyebrow="How you'll be evaluated"
    title="Four pillars. The data work carries the most weight."
    intro="Spend your effort where it counts — the perception/data pipeline is 40% of the score."
  >
    <div className="grid gap-6 md:grid-cols-2">
      {PILLARS.map((p, i) => (
        <Reveal key={p.name} delay={i * 0.07}>
          <div
            className={`flex h-full flex-col rounded-2xl border p-6 ${
              p.core ? "border-dimenso-cyan/40 bg-dimenso-cyan/[0.06]" : "border-border/60 bg-muted/15"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <p className="font-display text-xl text-foreground">{p.name}</p>
              <span className={`font-display text-3xl ${p.core ? "text-dimenso-cyan" : "text-primary"}`}>{p.weight}%</span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted/40">
              <div
                className={`h-full rounded-full ${p.core ? "bg-dimenso-cyan" : "bg-primary"}`}
                style={{ width: `${p.weight}%` }}
              />
            </div>
            <p className="mt-4 font-body text-base font-light leading-relaxed text-secondary">{p.body}</p>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal delay={0.1}>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-border/60 bg-muted/15 px-6 py-5">
        <span className="font-body text-sm text-secondary">Rewarded across all pillars:</span>
        {["Honesty about limitations", "Cited sources", "Reproducibility (we can run your code)"].map((x) => (
          <span key={x} className="inline-flex items-center gap-2 font-body text-base text-foreground">
            <CheckCircle2 className="h-5 w-5 text-primary" /> {x}
          </span>
        ))}
      </div>
    </Reveal>
  </Section>
);

export default Evaluation;
