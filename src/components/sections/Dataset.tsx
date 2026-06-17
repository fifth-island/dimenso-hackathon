import { useEffect, useState } from "react";
import { Download, FileText, Database, Lock } from "lucide-react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";
import { EVENT } from "@/config/event";

/** A URL has been filled in (no longer a {{PLACEHOLDER}}). */
const filled = (u: string) => !!u && !u.startsWith("{{");

/**
 * True once the kickoff moment has passed — downloads unlock when the
 * countdown reaches zero. Re-renders automatically at kickoff (no refresh).
 * If no valid kickoff date is set, there's no gate (treated as unlocked).
 */
function useUnlocked(iso: string): boolean {
  const target = iso ? new Date(iso).getTime() : NaN;
  const [unlocked, setUnlocked] = useState<boolean>(() => (isNaN(target) ? true : Date.now() >= target));
  useEffect(() => {
    if (isNaN(target) || unlocked) return;
    const id = setInterval(() => {
      if (Date.now() >= target) setUnlocked(true);
    }, 1000);
    return () => clearInterval(id);
  }, [target, unlocked]);
  return unlocked;
}

const LockedPill = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/20 px-6 py-3 font-body text-base text-secondary">
    {icon} {label}
  </span>
);

const Dataset = () => {
  const ds = EVENT.dataset;
  const unlocked = useUnlocked(EVENT.kickoffISO);
  const live = (u: string) => filled(u) && unlocked;

  return (
    <Section
      id="dataset"
      accent="cyan"
      eyebrow="Dataset"
      title={<>Get the data — <span className="text-dimenso-cyan">{ds.name}</span> · {ds.totalSize}</>}
      intro="Egocentric RGB video + head IMU for all four tasks. You pick ONE task, so you only need that task's folder (~0.4–0.5 GB) — or grab the full set. Downloads unlock when the countdown hits zero."
    >
      {/* Primary actions */}
      <Reveal>
        <div className="flex flex-wrap items-center gap-4">
          {live(ds.fullUrl) ? (
            <a
              href={ds.fullUrl}
              download
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-dimenso-cyan px-6 py-3 font-body text-base font-semibold text-background transition-colors hover:bg-dimenso-cyan/90"
            >
              <Download className="h-5 w-5" /> Full dataset ({ds.totalSize})
            </a>
          ) : (
            <LockedPill icon={<Lock className="h-5 w-5 text-dimenso-cyan" />} label="Full dataset · unlocks at kickoff" />
          )}

          {live(ds.readmeUrl) ? (
            <a
              href={ds.readmeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border/60 px-6 py-3 font-body text-base text-foreground transition-colors hover:border-dimenso-cyan/50"
            >
              <FileText className="h-5 w-5 text-dimenso-cyan" /> DATA_README
            </a>
          ) : (
            <LockedPill icon={<FileText className="h-5 w-5 text-dimenso-cyan" />} label="DATA_README · unlocks at kickoff" />
          )}
        </div>
      </Reveal>

      {/* Per-task downloads (pick ONE → grab just that one) */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ds.tasks.map((t, i) => (
          <Reveal key={t.tag} delay={i * 0.06}>
            <div className="flex h-full flex-col rounded-2xl border border-border/60 bg-muted/15 p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-dimenso-cyan">{t.tag}</span>
                <span className="font-body text-xs text-secondary">{t.recordings} recs · {t.size}</span>
              </div>
              <p className="mt-2 font-display text-lg leading-tight text-foreground">{t.name}</p>
              <div className="mt-4">
                {live(t.url) ? (
                  <a
                    href={t.url}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm font-semibold text-dimenso-cyan hover:underline"
                  >
                    <Download className="h-4 w-4" /> Download
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 font-body text-sm text-secondary">
                    <Lock className="h-4 w-4" /> Unlocks at kickoff
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Hosting / unlock note */}
      <Reveal delay={0.1}>
        <div className="mt-6 flex items-start gap-4 rounded-2xl border border-border/60 bg-muted/15 p-6">
          <Database className="mt-0.5 h-6 w-6 shrink-0 text-dimenso-cyan" />
          <p className="font-body text-sm leading-relaxed text-secondary md:text-base">
            Downloads stay locked until the countdown reaches zero (kickoff), then open automatically. Files are served
            from external storage — not from this site.
          </p>
        </div>
      </Reveal>
    </Section>
  );
};

export default Dataset;
