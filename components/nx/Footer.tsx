import Link from "next/link";
import Logo from "./Logo";
import Nombre from "./Nombre";
import { MARCA, PRIVACIDAD, REDES, TELEFONO, WA } from "@/lib/site";

const COLUMNAS: [string, [string, string][]][] = [
  ["Soluciones", [["Plataforma", "/#nucleo"], ["Servicios", "/#soluciones"], ["Cómo funciona", "/#como-funciona"]]],
  ["PowerFlow", [["Sobre PowerFlow", "/#sobre-powerflow"], ["Blog", "/blog"], ["Agendar cita", "/#cita"]]],
  ["Contacto", [["Escríbenos", "/#contacto"], ["Ubicación", "/#ubicacion"], ["Preguntas", "/#preguntas"]]],
];

export default function Footer() {
  return (
    <footer id="nosotros" className="nx-pie">
      <div className="mx-auto max-w-[1180px] px-5 pt-16 pb-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="flex items-center gap-2.5"><Logo size={40} /><span className="nx-nombre"><Nombre /></span></p>
            <p className="mt-2 text-[12.5px] text-white/60">Somos parte del Grupo <b className="text-white">N8nLabs</b></p>
            <p className="mt-3 max-w-[300px] text-[13.5px] leading-relaxed text-white/45">Automatización Power Automate para empresas en Madrid y España.</p>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[13.5px] text-[#8ab8ff]">WhatsApp {TELEFONO}</a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNAS.map(([t, l]) => (
              <div key={t}>
                <h3 className="text-[13px] text-white">{t}</h3>
                <ul className="mt-4 space-y-3 text-[13.5px] text-white/45">
                  {l.map(([n, h]) => <li key={n}><Link href={h} className="transition hover:text-white">{n}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <ul className="pf-redes" aria-label="Redes sociales">
          {REDES.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
        </ul>
        <div className="nx-marca-agua" aria-hidden>{MARCA}</div>
        <p className="text-[12.5px] text-white/40">© {new Date().getFullYear()} PowerFlow · Grupo N8nLabs. <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer" className="underline">Política de privacidad</a></p>
      </div>
    </footer>
  );
}
