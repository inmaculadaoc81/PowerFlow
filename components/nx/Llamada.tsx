import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import { WA } from "@/lib/site";

export default function Llamada() {
  return (
    <section className="nx-seccion">
      <Reveal y={50} scale={0.96}>
        <div className="nx-cta-caja">
          <div className="nx-cta-aro" aria-hidden />
          <div className="nx-cta" data-luz>
            <div className="nx-cta-foco" aria-hidden />
            <svg viewBox="0 0 100 100" className="nx-asterisco" aria-hidden>
              <g stroke="#fff" strokeWidth="14" strokeLinecap="round"><path d="M50 10 V90" /><path d="M15 30 L85 70" /><path d="M85 30 L15 70" /></g>
            </svg>
            <p className="nx-cta-arriba">PON TUS TAREAS EN</p>
            <h2 className="nx-cta-grande">PILOTO<br className="sm:hidden" /> AUTOMÁTICO</h2>
            <p className="nx-cta-sello">AUTOMATIZACIÓN · MADRID</p>
            <div className="nx-cta-abajo">
              <div>
                <p className="nx-cta-24">24/7</p>
                <p className="nx-cta-mini"><ArrowRight size={13} aria-hidden /> ATENCIÓN POR WHATSAPP</p>
              </div>
              <div className="max-w-[340px]">
                <p className="text-[14px] leading-relaxed text-white/70">Cuéntanos qué tarea se repite cada semana y te proponemos cómo simplificarla.</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link href="#cita" className="nx-boton nx-boton-blanco nx-boton-peq">Agendar cita</Link>
                  <a href={WA} target="_blank" rel="noopener noreferrer" className="nx-boton nx-boton-cristal nx-boton-peq">WhatsApp <ArrowUpRight size={14} aria-hidden /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="nx-cta-pie">LLAMADA GRATUITA · 30 MINUTOS · MADRID Y TODA ESPAÑA</p>
      </Reveal>
    </section>
  );
}
