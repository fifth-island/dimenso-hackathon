import { Target, Layers, Workflow, Receipt, Info } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const STEPS = [
  {
    icon: Target,
    title: "Pick ONE task & justify it",
    body: "Argue your choice on feasibility, data quality, and value to a lab. Going deep on one task is what we recommend.",
  },
  {
    icon: Layers,
    title: "Build a vertical slice",
    body: "Turn the raw glasses data into the cleanest robot-usable representation you can: hand/arm trajectories in a stable frame, gripper open/close events, object-interaction segments.",
  },
  {
    icon: Workflow,
    title: "Sketch how it feeds a humanoid",
    body: "Where possible, partially demonstrate the path: retargeting → policy → simulation.",
  },
  {
    icon: Receipt,
    title: "Write a feasibility & cost proposal",
    body: "How you'd take this from prototype to a real, working MVP — with numbers.",
  },
];

const Challenge = () => (
  <Section
    id="challenge"
    eyebrow="The Challenge"
    title="Build a vertical slice — and show your reasoning."
  >
    <div className="grid gap-6 md:grid-cols-2">
      {STEPS.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.08}>
          <div className="flex h-full gap-5 rounded-2xl border border-border/60 bg-muted/15 p-6 backdrop-blur-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/12">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-primary">{i + 1}</span>
                <p className="font-display text-xl text-foreground">{s.title}</p>
              </div>
              <p className="mt-2 font-body text-base font-light leading-relaxed text-secondary">{s.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal delay={0.1}>
      <div className="mt-6 flex items-start gap-4 rounded-2xl border border-dimenso-cyan/30 bg-dimenso-cyan/[0.06] p-6">
        <Info className="mt-0.5 h-6 w-6 shrink-0 text-dimenso-cyan" />
        <p className="font-body text-base leading-relaxed text-foreground md:text-lg">
          <span className="font-semibold">You will not finish the whole pipeline in the time available. Nobody would.</span>{" "}
          Go deep on the part you can do well — most likely perception/data — and be explicit and credible about the rest.
        </p>
      </div>
    </Reveal>
  </Section>
);

export default Challenge;
