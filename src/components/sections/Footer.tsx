import dimensoLogo from "@/assets/dimenso-logo-white.png";
import { EVENT } from "@/config/event";

const Footer = () => (
  <footer className="border-t border-border/60 bg-[hsl(222_47%_9%)]">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-12 text-center">
      <img src={dimensoLogo} alt="Dimenso" className="h-[22px] w-auto opacity-80" />
      <p className="font-body text-sm text-secondary">
        {EVENT.role} {EVENT.kind} · Participant brief
      </p>
      <p className="max-w-xl font-body text-xs leading-relaxed text-muted-foreground">
        Be factual, cite your sources, and be honest about what you didn't get to. We're hiring for how you reason —
        not for a finished robot.
      </p>
    </div>
  </footer>
);

export default Footer;
