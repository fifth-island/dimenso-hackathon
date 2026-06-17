import { Activity, Video, AlertTriangle } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { EVENT } from "@/config/event";

const TREE = `${EVENT.dataset.name}/
  task_01/   (sample weighing)                 — 6 recordings
  task_02/   (well-plate movement)             — 7 recordings
  task_03/   (pipetting, micropipette)         — 6 recordings
  task_04/   (Pasteur-pipette liquid transfer) — 4 recordings
    VID_YYYYMMDD_HHMMSS_.../
      base.mp4   # egocentric RGB · ~1080p H.264 · ~30 fps · 30–50 s
      imu.json   # head IMU @ 100 Hz`;

const TheData = () => (
  <Section
    id="data"
    accent="cyan"
    eyebrow="The Data"
    title="Head-mounted RGB + IMU. That's it."
    intro="No depth, no external cameras, no mocap. Everything you reconstruct comes from one egocentric video and one IMU stream per recording."
  >
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Folder tree */}
      <Reveal>
        <div className="h-full overflow-hidden rounded-2xl border border-border/60 bg-[hsl(222_47%_9%)]">
          <div className="flex items-center gap-2 border-b border-border/60 px-5 py-3">
            <Video className="h-4 w-4 text-dimenso-cyan" />
            <span className="font-body text-sm text-secondary">dataset layout — handed to you at kickoff</span>
          </div>
          <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed text-foreground/90">{TREE}</pre>
        </div>
      </Reveal>

      {/* IMU spec card */}
      <Reveal delay={0.1}>
        <div className="flex h-full flex-col rounded-2xl border border-dimenso-cyan/30 bg-dimenso-cyan/[0.06] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-dimenso-cyan/30 bg-dimenso-cyan/15">
              <Activity className="h-6 w-6 text-dimenso-cyan" />
            </div>
            <div>
              <p className="font-display text-xl text-foreground">imu.json</p>
              <p className="font-body text-sm text-secondary">head IMU @ 100 Hz</p>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 font-body text-sm">
            {[
              ["samplingRateHz", "100"],
              ["sampleCount", "n"],
              ["startTimeNs", "int64"],
              ["accel", "m/s² · gravity-ref"],
              ["gyro", "rad/s"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col">
                <dt className="text-secondary">{k}</dt>
                <dd className="font-mono text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-lg border border-border/60 bg-[hsl(222_47%_9%)] px-4 py-3">
            <p className="font-body text-xs uppercase tracking-widest text-secondary">each sample row</p>
            <code className="mt-1 block font-mono text-[13px] text-dimenso-cyan">
              [ t, accel_x, accel_y, accel_z, gyro_x, gyro_y, gyro_z ]
            </code>
          </div>
        </div>
      </Reveal>
    </div>

    {/* The unlock callout */}
    <Reveal delay={0.15}>
      <div className="mt-6 flex items-start gap-4 rounded-2xl border border-primary/30 bg-primary/[0.07] p-6">
        <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
        <p className="font-body text-base leading-relaxed text-foreground md:text-lg">
          <span className="font-semibold">The IMU is your camera / head-motion signal</span> — using it to recover head
          pose and separate head motion from hand motion is exactly the kind of move we're hoping to see. Establishing how
          the IMU lines up in time with the video frames is <span className="text-primary">part of the challenge</span>:
          inspect the timestamps, don't assume a clean offset. How well you exploit this data — <span className="text-primary">especially the IMU</span> — is the largest part of your score.
        </p>
      </div>
    </Reveal>
  </Section>
);

export default TheData;
