import type { CSSProperties } from "react";
import { Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import FormularioPortada from "@/components/FormularioPortada";
import Cielo from "./Cielo";
import Tablero from "./Tablero";
import { DIRECCION, MAPA, WA, PRIVACIDAD } from "@/lib/site";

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

const CONTACTO = [
  { Icono: MessageCircle, t: "WhatsApp · 24 h · +34 696 66 05 98", h: WA, ext: true },
  { Icono: Phone, t: "Atención telefónica 24 h · +34 623 201 011", h: "tel:+34623201011" },
  { Icono: Clock, t: "Oficina: lunes a viernes · 09:30–18:00" },
  { Icono: MapPin, t: DIRECCION, h: MAPA, ext: true },
  { Icono: Star, t: "Ver la ficha y reseñas en Google", h: MAPA, ext: true },
];

export default function Hero() {
  return (
    <section id="inicio" className="nx-hero" data-luz>
      <div className="nx-foco" aria-hidden />
      <div className="nx-haz" aria-hidden />
      <Cielo className="nx-estrellas" />
      <div className="nx-horizonte" aria-hidden><i /><i /></div>
      <div className="nx-hero-deco" aria-hidden><Tablero /></div>

      <div className="nx-hero-grid">
        <div className="nx-hero-izq">
          <h1 className="nx-titular">
            <span className="sr-only">Automatización con Power Automate para empresas en Madrid. </span>
            <Palabras texto="Tu trabajo repetitivo," desde={0} />
            <br />
            <Palabras texto="en" desde={3} /> <span className="nx-azul"><Palabras texto="piloto automático" desde={4} /></span>
          </h1>
          <p className="nx-sub nx-entra" style={{ "--d": ".28s" } as CSSProperties}>Escríbenos o reserva una llamada gratuita de 30 minutos y vemos qué proceso puedes automatizar.</p>
          <ul className="nx-contacto">
            {CONTACTO.map(({ Icono, t, h, ext }, i) => {
              const dentro = <><span className="nx-icono"><Icono size={17} /></span><span>{t}</span></>;
              return (
                <li key={t} className={`nx-entra${i >= 3 ? " nx-ancha" : ""}`} style={{ "--d": `${0.4 + i * 0.08}s` } as CSSProperties}>
                  {h ? <a href={h} className="nx-ficha" {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{dentro}</a> : <span className="nx-ficha">{dentro}</span>}
                </li>
              );
            })}
          </ul>
        </div>
        <div id="cita-portada" className="nx-entra nx-cristal" style={{ "--d": ".5s" } as CSSProperties}><FormularioPortada cita="#cita" privacidad={PRIVACIDAD} /></div>
      </div>
    </section>
  );
}
