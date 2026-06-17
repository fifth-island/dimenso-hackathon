import { Github, Link2, FileCheck } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { EVENT } from "@/config/event";

const STEPS = [
  {
    icon: Github,
    title: "Push to a public GitHub repo",
    body: "Make your repository public so we can clone and run it.",
  },
  {
    icon: Link2,
    title: "Send the link by the deadline",
    body: `Submit your repo link by ${EVENT.deadlineLabel}.`,
  },
  {
    icon: FileCheck,
    title: "Make it reproducible",
    body: "Your README must tell us exactly how to reproduce your results. If something doesn't run, say so.",
  },
];

const Submission = () => (
  <Section id="submission" eyebrow="Submission" title="How to submit.">
    <div className="grid gap-6 md:grid-cols-3">
      {STEPS.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.08}>
          <div className="flex h-full flex-col rounded-2xl border border-border/60 bg-muted/15 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/25 bg-primary/12">
              <s.icon className="h-6 w-6 text-primary" />
            </div>
            <p className="mt-4 font-display text-lg text-foreground">{s.title}</p>
            <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-secondary">{s.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Submission;
