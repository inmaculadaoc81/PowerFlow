import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Cielo from "./Cielo";
import Tablero from "./Tablero";
import { MARCA, WA } from "@/lib/site";

/** Cada palabra sale del desenfoque, una detrás de otra. */
function Palabras({ texto, desde }: { texto: string; desde: number }) {
  return (
    <span aria-hidden>
      {texto.split(" ").map((p, i, todas) => (
        <span key={i}>
          <span className="nx-entra nx-palabra" style={{ "--d": `${0.14 + (desde + i) * 0.09}s` } as CSSProperties}>{p}</span>
          {i < todas.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="nx-hero" data-luz>
      <div className="nx-foco" aria-hidden />
      <div className="nx-haz" aria-hidden />
      <Cielo className="nx-estrellas" />
      <div className="nx-horizonte" aria-hidden><i /><i /></div>

      <div className="nx-hero-texto">
        <h1 className="nx-insignia nx-entra" style={{ "--d": ".05s" } as CSSProperties}><Sparkles size={14} aria-hidden /> Automatización con Power Automate para empresas en Madrid</h1>
        <p className="nx-titular" aria-label="Tu trabajo repetitivo, en piloto automático">
          <Palabras texto="Tu trabajo repetitivo," desde={0} />
          <br />
          <Palabras texto="en" desde={3} /> <span className="nx-azul"><Palabras texto="piloto automático" desde={4} /></span>
        </p>
        <p className="nx-sub nx-entra" style={{ "--d": ".28s" } as CSSProperties}>
          {MARCA} conecta tus herramientas con Microsoft Power Automate para que el trabajo repetitivo se haga solo y tu equipo se dedique a lo importante.
        </p>
        <div className="nx-botones nx-entra" style={{ "--d": ".4s" } as CSSProperties}>
          <Link href="#cita" className="nx-boton nx-boton-azul">Agendar cita <ArrowUpRight size={16} aria-hidden /></Link>
          <a href={WA} target="_blank" rel="noopener noreferrer" className="nx-boton nx-boton-cristal">Escribir por WhatsApp <ArrowUpRight size={16} aria-hidden /></a>
        </div>
        <p className="nx-nota nx-entra" style={{ "--d": ".5s" } as CSSProperties}>
          Llamada gratuita de 30 minutos · <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp +34 623 201 011</a>
        </p>
      </div>

      <div className="nx-entra" style={{ "--d": ".6s" } as CSSProperties}><Tablero /></div>
    </section>
  );
}
