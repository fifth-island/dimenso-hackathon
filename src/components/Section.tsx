import { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  accent?: "orange" | "cyan";
  className?: string;
  children?: ReactNode;
}

/** Consistent section shell: anchor id, eyebrow pill, display heading, intro. */
const Section = ({ id, eyebrow, title, intro, accent = "orange", className = "", children }: SectionProps) => {
  const eyebrowCls =
    accent === "cyan"
      ? "text-dimenso-cyan border-dimenso-cyan/40 bg-dimenso-cyan/10"
      : "text-primary border-primary/40 bg-primary/10";

  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        {(eyebrow || title || intro) && (
          <Reveal className="mb-12 md:mb-16">
            {eyebrow && (
              <span className={`inline-block rounded-full border px-3 py-1 font-body text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowCls}`}>
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-tight text-foreground md:text-5xl">
                {title}
              </h2>
            )}
            {intro && (
              <p className="mt-5 max-w-3xl font-body text-lg font-light leading-relaxed text-secondary md:text-xl">
                {intro}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
