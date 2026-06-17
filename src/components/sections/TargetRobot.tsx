import { Bot, Hand, Grip } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const TargetRobot = () => (
  <Section
    id="target-robot"
    eyebrow="Target robot"
    title="A Unitree G1 humanoid — your hand choice depends on the task."
    intro="Ready-to-simulate Unitree models are publicly available; use whichever simulator and tools you prefer. State your assumption in the report — the choice affects what 'retargeting' even means."
  >
    <div className="grid gap-6 md:grid-cols-3">
      <Reveal>
        <div className="flex h-full flex-col items-start rounded-2xl border border-primary/30 bg-primary/[0.06] p-6">
          <Bot className="h-8 w-8 text-primary" />
          <p className="mt-4 font-display text-xl text-foreground">Unitree G1</p>
          <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-secondary">The default target humanoid.</p>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="flex h-full flex-col items-start rounded-2xl border border-border/60 bg-muted/15 p-6">
          <Hand className="h-8 w-8 text-dimenso-cyan" />
          <p className="mt-4 font-display text-xl text-foreground">Dexterous hand</p>
          <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-secondary">
            For finger-dexterity tasks — pipetting, Pasteur-pipette transfer, weighing pours — assume a five-finger dexterous hand (e.g. Unitree Dex5-1, 20 DoF).
          </p>
        </div>
      </Reveal>
      <Reveal delay={0.16}>
        <div className="flex h-full flex-col items-start rounded-2xl border border-border/60 bg-muted/15 p-6">
          <Grip className="h-8 w-8 text-dimenso-cyan" />
          <p className="mt-4 font-display text-xl text-foreground">Parallel gripper</p>
          <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-secondary">
            Fine for pick-and-place — e.g. well-plate movement.
          </p>
        </div>
      </Reveal>
    </div>
  </Section>
);

export default TargetRobot;
