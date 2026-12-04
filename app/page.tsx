import { Clock, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import Reserva from "@/components/Reserva";
import { Reveal } from "@/components/anim/Reveal";
import Calculadora from "@/components/nx/Calculadora";
import Carrusel from "@/components/nx/Carrusel";
import Casos from "@/components/nx/Casos";
import Control from "@/components/nx/Control";
import EnVista from "@/components/nx/EnVista";
import Funciones from "@/components/nx/Funciones";
import Hero from "@/components/nx/Hero";
import Intro from "@/components/nx/Intro";
import Llamada from "@/components/nx/Llamada";
import Nucleo from "@/components/nx/Nucleo";
import Pasos from "@/components/nx/Pasos";
import Pausa from "@/components/nx/Pausa";
import Formulario from "@/components/nx/Formulario";
import Sobre from "@/components/nx/Sobre";
import { DIRECCION, MAPA, WA } from "@/lib/site";

const FAQ = [
  { q: "¿Trabajáis con Microsoft Power Automate?", a: "Sí. Creamos y mejoramos flujos entre herramientas de Microsoft 365, como Outlook, Teams y SharePoint, y con otros sistemas cuando existe una integración compatible." },
  { q: "¿Cuánto tarda en ponerse en marcha un flujo?", a: "Depende del proceso y de las herramientas que conecte. Un flujo sencillo puede estar listo en una o dos semanas; los procesos más amplios se planifican por fases." },
  { q: "¿Tengo que cambiar las herramientas que uso?", a: "No. Conectamos las que ya tenéis (correo, hojas de cálculo, CRM, formularios…) para que compartan la información sin copiar y pegar." },
  { q: "¿Qué tipo de tareas se pueden automatizar?", a: "Aprobaciones, avisos y recordatorios, captura de datos de formularios, generación de documentos y el paso de información entre aplicaciones." },
  { q: "¿Incluye soporte y mantenimiento?", a: "Sí. Revisamos que el flujo siga funcionando y lo ajustamos cuando cambian vuestras necesidades." },
  { q: "¿Cómo empiezo?", a: "Agenda una cita gratuita o escríbenos por WhatsApp: nos cuentas el proceso que te quita tiempo y te proponemos cómo simplificarlo." },
];

const DATOS = [
  { Icono: MessageCircle, t: "WhatsApp · 24 h · +34 696 66 05 98", h: WA },
  { Icono: Phone, t: "Atención telefónica 24 h · +34 623 201 011", h: "tel:+34623201011" },
  { Icono: Clock, t: "Oficina: lunes a viernes · 09:30–18:00" },
  { Icono: MapPin, t: DIRECCION, h: MAPA },
  { Icono: MapPin, t: "Aparcamiento público: C. Blasco de Garay, 61" },
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Intro />
      <Pausa><Hero /></Pausa>
      <Pausa><Carrusel /></Pausa>
      <Pausa><Nucleo /></Pausa>
      <Pausa><Funciones /></Pausa>
      <Pausa><Pasos /></Pausa>
      <Pausa><Control /></Pausa>
      <Pausa><Casos /></Pausa>
      <Pausa><Calculadora /></Pausa>
      <Pausa><Sobre /></Pausa>
      <Pausa><Llamada /></Pausa>

      <section id="preguntas" className="nx-seccion">
        <Reveal className="nx-encabezado"><h2 className="nx-h2">Lo que suelen<span className="azul">preguntarnos.</span></h2></Reveal>
        <div className="mx-auto max-w-[820px] space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06} y={20}>
              <details className="nx-tarjeta group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] text-white">
                  {f.q}<Plus size={19} className="shrink-0 text-[#6ea2ff] transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-[14px] leading-relaxed text-white/55">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="cita" className="nx-seccion">
        <Reveal className="nx-encabezado">
          <h2 className="nx-h2">Hablemos de ese proceso<span className="azul">que te roba tiempo.</span></h2>
          <p className="nx-entradilla">Agenda una llamada gratuita de 30 minutos.</p>
        </Reveal>
        <div className="space-y-4">
          <div className="nx-tarjeta p-2 md:p-4"><EnVista alto={520} una><Reserva /></EnVista></div>
        </div>
      </section>

      <section id="contacto" className="nx-seccion pb-16">
        <Reveal className="nx-encabezado">
          <h2 className="nx-h2">¿Qué tarea repetirías<span className="azul">por última vez?</span></h2>
          <p className="nx-entradilla">Dinos qué proceso quieres automatizar, qué herramientas utilizas y en qué momento se atasca.</p>
        </Reveal>
        <div className="space-y-4">
          <Formulario />
          <ul id="ubicacion" className="nx-datos">
            {DATOS.map(({ Icono, t, h }) => {
              const dentro = <><span><Icono size={17} /></span>{t}</>;
              return <li key={t} className="nx-tarjeta">{h ? <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{dentro}</a> : <div>{dentro}</div>}</li>;
            })}
          </ul>
          <div className="nx-tarjeta p-2">
            <iframe title="Mapa" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Calle+Joaqu%C3%ADn+Mar%C3%ADa+L%C3%B3pez+26+28015+Madrid&output=embed" className="nx-mapa-google" />
          </div>
        </div>
      </section>
    </main>
  );
}
