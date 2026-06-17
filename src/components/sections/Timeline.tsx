import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const ROWS = [
  { t: "0:00 – 0:30", f: "Setup + data familiarization (env, watch videos, inspect IMU)" },
  { t: "0:30 – 1:00", f: "Pick task, write framing + assumptions" },
  { t: "1:00 – 3:00", f: "Data pipeline — extract hand poses, use IMU, build the robot-usable dataset", core: true },
  { t: "3:00 – 3:50", f: "Method slice — retargeting concept + minimal sim viz or BC sketch" },
  { t: "3:50 – 4:20", f: "Feasibility & cost proposal" },
  { t: "4:20 – 4:30", f: "Report polish + push; write honest limitations" },
  { t: "4:30 – 5:00", f: "Presentations — 10 min per participant", present: true },
];

const Timeline = () => (
  <Section
    id="timeline"
    eyebrow="Suggested shape"
    title="4h 30m build + 30 min presentations"
    intro="Share as guidance, not a rule. The data pipeline is where the bulk of your time — and score — should go."
  >
    <div className="relative">
      <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border/70 md:left-[170px]" />
      <div className="space-y-4">
        {ROWS.map((r, i) => (
          <Reveal key={r.t} delay={i * 0.05}>
            <div className="relative flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
              <div className="flex items-center gap-4 md:w-[170px] md:justify-end md:pr-8">
                <span className="font-mono text-sm text-secondary md:order-1">{r.t}</span>
                <span
                  className={`order-first h-3.5 w-3.5 shrink-0 rounded-full border-2 md:absolute md:left-[164px] ${
                    r.core
                      ? "border-dimenso-cyan bg-dimenso-cyan"
                      : r.present
                      ? "border-primary bg-primary"
                      : "border-border bg-background"
                  }`}
                />
              </div>
              <div
                className={`flex-1 rounded-xl border px-5 py-3.5 font-body text-[15px] ${
                  r.core
                    ? "border-dimenso-cyan/40 bg-dimenso-cyan/[0.06] text-foreground"
                    : r.present
                    ? "border-primary/40 bg-primary/[0.06] text-foreground"
                    : "border-border/60 bg-muted/15 text-secondary"
                }`}
              >
                {r.f}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </Section>
);

export default Timeline;
