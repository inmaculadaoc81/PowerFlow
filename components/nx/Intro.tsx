import Logo from "./Logo";
import { MARCA } from "@/lib/site";

/** Presentación de entrada: el logo y el nombre letra a letra. Solo con CSS y sin bloquear los clics. */
export default function Intro() {
  return (
    <div className="nx-intro" aria-hidden>
      <Logo size={118} className="nx-intro-logo" />
      <p className="nx-intro-nombre">
        {[...MARCA].map((l, i) => <span key={i} className={i >= 5 ? "pf-letra-flow" : undefined} style={{ animationDelay: `${0.35 + i * 0.08}s` }}>{l}</span>)}
      </p>
      <p className="nx-intro-lema">Somos parte del Grupo N8nLabs</p>
    </div>
  );
}
