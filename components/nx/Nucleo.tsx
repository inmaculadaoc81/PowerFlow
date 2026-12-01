"use client";
// «Un solo núcleo»: la esfera con anillo de colores y cuatro tarjetas de cristal conectadas.
import { FileCheck2, LineChart, Plus, Repeat2, UserCheck } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";

/** Cables: de cada tarjeta a la esfera, en un lienzo de 1100 × 440 que se estira con la sección. */
const CABLES = [
  "M214 110 C330 110 318 214 430 220",
  "M214 330 C330 330 318 226 430 220",
  "M886 110 C770 110 782 214 670 220",
  "M886 330 C770 330 782 226 670 220",
];

/** Fila de etiquetas que se desliza sin fin dentro de la tarjeta. */
function Cinta({ items, inversa = false }: { items: string[]; inversa?: boolean }) {
  return (
    <div className="nx-cinta-fichas">
      <div className={inversa ? "inversa" : ""}>
        {[...items, ...items].map((t, i) => <span key={i} aria-hidden={i >= items.length}>{t}</span>)}
      </div>
    </div>
  );
}

export default function Nucleo() {
  return (
    <section id="nucleo" className="nx-seccion">
      <Reveal className="nx-encabezado">
        <p className="nx-insignia"><Repeat2 size={14} aria-hidden /> El núcleo</p>
        <h2 className="nx-h2">Un solo núcleo.<span>Todos los flujos conectados.</span></h2>
        <p className="nx-entradilla">Tareas, documentos, avisos y datos comparten la misma información, así cada paso sabe lo que ha pasado en el anterior.</p>
      </Reveal>

      <div className="nx-nucleo" data-luz>
        <svg className="nx-cables" viewBox="0 0 1100 440" preserveAspectRatio="none" aria-hidden>
          {CABLES.map((d, i) => (
            <g key={d}>
              <path d={d} fill="none" stroke="rgba(130,170,255,.5)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
              <circle r="3.5" fill="#fff"><animateMotion dur="3.2s" begin={`${i * 0.8}s`} repeatCount="indefinite" path={d} keyPoints={i % 2 ? "0;1" : "1;0"} keyTimes="0;1" calcMode="linear" /></circle>
            </g>
          ))}
        </svg>

        <Reveal className="nx-vidrio nx-v1" x={-34} y={0}>
          <p className="nx-vidrio-t">Tareas</p>
          <Cinta items={["Revisar alta", "Llamar al cliente", "Enviar factura"]} />
          <Cinta items={["Informe semanal", "Actualizar hoja", "Confirmar cita"]} inversa />
          <p className="nx-pie-vidrio"><i style={{ background: "#4d8dff" }} /> En directo</p>
          <span className="nx-etiqueta-baja"><i /> <b>4 listas</b> En directo</span>
        </Reveal>

        <Reveal className="nx-vidrio nx-v2" x={-34} y={0} delay={0.12}>
          <p className="nx-vidrio-t">Aprobaciones</p>
          <div className="nx-fichas-fila"><span><FileCheck2 size={12} /> Presupuesto</span></div>
          <div className="nx-fichas-fila"><span><UserCheck size={12} /> Lo revisa tu responsable</span></div>
          <p className="nx-entrada-falsa">Crear un paso nuevo… <b><Plus size={12} /></b></p>
          <span className="nx-etiqueta-baja"><i /> <b>3 pasos</b> automáticos</span>
        </Reveal>

        <div className="nx-esfera" aria-hidden>
          <div className="nx-esfera-halo" />
          <div className="nx-esfera-anillo" />
          <div className="nx-esfera-centro"><i /><i /></div>
        </div>

        <Reveal className="nx-vidrio nx-v3" x={34} y={0} delay={0.06}>
          <p className="nx-vidrio-t flex items-center justify-between">Actividad <em><LineChart size={11} /> Ejemplo</em></p>
          <div className="nx-mini-barras" aria-hidden>
            {[34, 46, 70, 52, 92].map((v, i) => <span key={i}><i style={{ height: `${v}%`, animationDelay: `${i * 0.15}s` }} />{["Lu", "Ma", "Mi", "Ju", "Vi"][i]}</span>)}
          </div>
          <span className="nx-etiqueta-baja"><i /> <b>Esta semana</b> ejemplo</span>
        </Reveal>

        <Reveal className="nx-vidrio nx-v4" x={34} y={0} delay={0.18}>
          <p className="nx-vidrio-t">Ideas</p>
          <Cinta items={["Automatizar el informe", "Revisar plazos", "Menos correos"]} />
          <Cinta items={["Avisar antes del plazo", "Unir formularios", "Ordenar carpetas"]} inversa />
          <p className="nx-pie-vidrio"><i style={{ background: "#35e0b0" }} /> Para revisar contigo</p>
          <span className="nx-etiqueta-baja"><i /> <b>12 ideas</b> nuevas</span>
        </Reveal>
      </div>
    </section>
  );
}
