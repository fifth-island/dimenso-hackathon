import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const TASKS = [
  {
    img: "/tasks/task_01_sample_weighing.jpg",
    name: "Sample weighing",
    tag: "task_01",
    recordings: 6,
    blurb: "Weigh a sample on a balance — careful pours, dexterous-hand territory.",
  },
  {
    img: "/tasks/task_02_wellplate_movement.jpg",
    name: "Well-plate movement",
    tag: "task_02",
    recordings: 7,
    blurb: "Pick-and-place a well plate — a parallel gripper is fine here.",
  },
  {
    img: "/tasks/task_03_pipetting.jpg",
    name: "Pipetting (micropipette)",
    tag: "task_03",
    recordings: 6,
    blurb: "Aspirate and dispense with a micropipette — fine finger control.",
  },
  {
    img: "/tasks/task_04_pasteur_pipette.jpg",
    name: "Pasteur-pipette transfer",
    tag: "task_04",
    recordings: 4,
    blurb: "Liquid transfer with a Pasteur pipette — squeeze-bulb dexterity.",
  },
];

const Tasks = () => (
  <Section
    id="tasks"
    eyebrow="Choose your task"
    title="Pick ONE task. Go deep."
    intro="Each frame is sampled from one representative recording. Going deep on a single task is what we recommend — but you're welcome to extend your pipeline to more if you have time."
  >
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {TASKS.map((t, i) => (
        <Reveal key={t.tag} delay={i * 0.08}>
          <div className="group h-full overflow-hidden rounded-2xl border border-border/60 bg-muted/15 transition-colors hover:border-primary/40">
            <div className="aspect-video overflow-hidden bg-background">
              <img
                src={t.img}
                alt={t.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">{t.tag}</span>
                <span className="font-body text-xs text-secondary">{t.recordings} recordings</span>
              </div>
              <p className="mt-2 font-display text-xl text-foreground">{t.name}</p>
              <p className="mt-2 font-body text-sm font-light leading-relaxed text-secondary">{t.blurb}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Tasks;
