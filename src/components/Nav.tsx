import { useEffect, useState } from "react";
import dimensoLogo from "@/assets/dimenso-logo-white.png";

const LINKS = [
  { id: "mission", label: "Mission" },
  { id: "data", label: "The Data" },
  { id: "tasks", label: "Tasks" },
  { id: "dataset", label: "Download" },
  { id: "challenge", label: "Challenge" },
  { id: "evaluation", label: "Scoring" },
  { id: "timeline", label: "Timeline" },
];

const Nav = () => {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3">
          <img src={dimensoLogo} alt="Dimenso" className="h-[18px] w-auto" />
          <span className="hidden border-l border-border pl-3 font-body text-[13px] text-muted-foreground sm:inline">
            Hackathon
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-md px-3 py-1.5 font-body text-[14px] transition-colors ${
                active === l.id ? "text-primary" : "text-foreground/65 hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#submission"
          className="rounded-md bg-primary px-4 py-1.5 font-body text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          How to submit
        </a>
      </div>
    </header>
  );
};

export default Nav;
