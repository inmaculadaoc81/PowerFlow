// «Sobre PowerFlow»: el texto de la web de siempre (es el que explica el servicio a quien llega desde Google).
import { ArrowUpRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import { MAPA } from "@/lib/site";

const RAZONES = [
  ["Recupera tiempo", "Reduce los pasos repetitivos que frenan a tu equipo."],
  ["Conecta tu trabajo", "Unimos sistemas y avisos en un flujo comprensible."],
  ["Menos errores manuales", "Define reglas para que cada tarea siga el mismo proceso."],
  ["Crece sin más rutina", "Adapta las automatizaciones a medida que cambian tus necesidades."],
];

export default function Sobre() {
  return (
    <section id="sobre-powerflow" className="nx-seccion">
      <Reveal className="nx-encabezado">
        <h2 className="nx-h2">¿Por qué PowerFlow?<span className="azul">Tu tiempo vale más que copiar y pegar.</span></h2>
      </Reveal>
      <ul className="pf-razones">
        {RAZONES.map(([t, d], i) => (
          <li key={t}><Reveal delay={i * 0.08} y={24} className="h-full"><div className="nx-tarjeta h-full p-6"><h3>{t}</h3><p>{d}</p></div></Reveal></li>
        ))}
      </ul>
      <Reveal y={30}>
        <div className="nx-tarjeta pf-sobre">
          <h3>Desarrollo de Power Automate para empresas en Madrid y España</h3>
          <p>Hay tareas que parecen pequeñas hasta que las sumas: copiar un adjunto, avisar de una aprobación, pasar un dato de una herramienta a otra. Si tu equipo hace lo mismo cada mañana, ese tiempo no vuelve. En PowerFlow diseñamos automatizaciones con Microsoft Power Automate para que los procesos rutinarios se ejecuten siguiendo reglas claras.</p>
          <p>Trabajamos con flujos entre herramientas de Microsoft 365, como Outlook, Teams y SharePoint, y con otros sistemas cuando existe una integración compatible. Podemos ayudarte a automatizar avisos, aprobaciones, movimientos de información y tareas administrativas. Primero entendemos tu proceso; después vemos qué puede automatizarse, qué permisos hacen falta y qué debe seguir supervisando una persona.</p>
          <p>¿Buscas un desarrollador de Power Automate o necesitas mejorar un flujo que ya utilizas? Cuéntanos qué ocurre y qué resultado necesitas. Te explicaremos las opciones antes de plantear una implementación.</p>
          <a href={MAPA} target="_blank" rel="noopener noreferrer" className="nx-boton nx-boton-cristal nx-boton-peq mt-5"><MapPin size={15} aria-hidden /> Ver la ficha en Google <ArrowUpRight size={14} aria-hidden /></a>
        </div>
      </Reveal>
    </section>
  );
}
