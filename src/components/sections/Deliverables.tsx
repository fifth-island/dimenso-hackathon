import { CheckCircle2, FolderTree, Presentation } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const REPO = `data_pipeline/   # extraction, IMU sync, dataset build  ← the core
notebooks/       # exploration / sanity checks
method/          # retargeting + policy sketch (and overfit demo if any)
sim/             # MuJoCo scripts / configs
report/          # report.(md|pdf) + figures
README.md        # what's where + exact commands to reproduce`;

const REPORT_SECTIONS = [
  "Problem framing & assumptions — task chosen and why",
  "Data pipeline (the centerpiece) — how raw video+IMU became robot-usable data",
  "Method — perception → retargeting → imitation learning → simulation",
  "Validation — overlays, reprojection, trajectory plots",
  "Feasibility & cost proposal — BOM, compute $, data needs, timeline, risks",
  "Limitations & next steps",
  "References — papers / tools / datasets you used",
];

const Deliverables = () => (
  <Section
    id="deliverables"
    eyebrow="Deliverables"
    title="A GitHub repo, a report, and a short live talk."
  >
    <div className="grid gap-6 lg:grid-cols-2">
      <Reveal>
        <div className="h-full overflow-hidden rounded-2xl border border-border/60 bg-[hsl(222_47%_9%)]">
          <div className="flex items-center gap-2 border-b border-border/60 px-5 py-3">
            <FolderTree className="h-4 w-4 text-primary" />
            <span className="font-body text-sm text-secondary">suggested repo layout</span>
          </div>
          <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed text-foreground/90">{REPO}</pre>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="h-full rounded-2xl border border-border/60 bg-muted/15 p-6">
          <p className="font-display text-xl text-foreground">Required report sections</p>
          <ul className="mt-4 space-y-3">
            {REPORT_SECTIONS.map((s, i) => (
              <li key={i} className="flex items-start gap-3 font-body text-[15px] leading-snug text-secondary">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span><span className="font-medium text-foreground">{i + 1}.</span> {s}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>

    <Reveal delay={0.15}>
      <div className="mt-6 flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary/[0.07] p-6">
        <Presentation className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
        <p className="font-body text-base leading-relaxed text-foreground md:text-lg">
          <span className="font-semibold">Live presentation:</span> a 30-minute block — <span className="text-primary">10 minutes per participant</span>.
          Walk us through the task you chose and why, your data pipeline, what you validated, and your feasibility/cost
          proposal. Slides are optional; showing your repo, plots, and any simulation is encouraged.
        </p>
      </div>
    </Reveal>
  </Section>
);

export default Deliverables;
