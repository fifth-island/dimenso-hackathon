import { Quote, Target } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const GOAL_STEPS = [
  <>Pick <span className="font-semibold text-foreground">ONE</span> of the four tasks.</>,
  <>Turn its glasses video + IMU into a clean, robot-usable dataset — trajectories, gripper events. <span className="font-medium text-primary">← the core · 40%</span></>,
  <>Sketch how it feeds a Unitree humanoid: <span className="text-foreground">retargeting → policy → simulation</span>.</>,
  <>Write a feasibility &amp; cost proposal (prototype → MVP).</>,
];

const Mission = () => (
  <Section
    id="mission"
    eyebrow="The Mission"
    title={<>You work at Dimenso. Turn a human demo into something a robot could run.</>}
    intro="Our scientists wear smart glasses while doing lab work. For one chosen task, convert a human demonstration into something a Unitree humanoid could execute in simulation — and show us how you think about getting there."
  >
    {/* Goal callout — the straightforward "here's exactly what you do" */}
    <Reveal className="mb-8">
      <div className="rounded-2xl border border-primary/40 bg-primary/[0.08] p-8 md:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/15">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <p className="font-display text-2xl text-foreground md:text-3xl">Your goal — in plain terms</p>
        </div>

        <p className="mt-5 max-w-3xl font-body text-lg font-light leading-relaxed text-foreground md:text-xl">
          Turn a human demo of <span className="font-semibold text-primary">one</span> lab task into a robot-usable
          dataset — and credibly plan the path to a humanoid that could do it.
        </p>

        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {GOAL_STEPS.map((txt, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl border border-border/50 bg-background/30 px-4 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm text-primary-foreground">
                {i + 1}
              </span>
              <span className="font-body text-[15px] leading-snug text-secondary">{txt}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-2 font-body text-base">
          <span className="text-secondary">Deliver:</span>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-foreground">GitHub repo</span>
          <span className="text-secondary">+</span>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-foreground">report</span>
          <span className="text-secondary">+</span>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-foreground">10-min live talk</span>
        </div>
      </div>
    </Reveal>

    <div className="grid gap-6 md:grid-cols-2">
      <Reveal>
        <div className="h-full rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-8">
          <Quote className="h-8 w-8 text-primary" />
          <p className="mt-4 font-display text-2xl leading-snug text-foreground md:text-3xl">
            We hire for how you reason about an open-ended robotics problem — not for a finished robot.
          </p>
          <p className="mt-4 font-body text-base font-light leading-relaxed text-secondary">
            A clean, well-justified data pipeline plus an honest plan will beat a flashy demo built on hand-waving.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="h-full rounded-2xl border border-border/60 bg-muted/15 p-8 backdrop-blur-sm">
          <p className="font-display text-xl text-foreground">The only sensor data you have</p>
          <p className="mt-4 font-body text-base font-light leading-relaxed text-secondary">
            What the glasses captured: <span className="font-medium text-foreground">RGB video + the IMU stream</span>.
            No motion-capture, no depth, no external cameras.
          </p>
          <p className="mt-4 font-body text-base font-light leading-relaxed text-secondary">
            Recovering useful hand/arm motion from <span className="text-foreground">only this</span> is the heart of the challenge.
          </p>
        </div>
      </Reveal>
    </div>
  </Section>
);

export default Mission;
