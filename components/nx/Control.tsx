import { BellRing, ChartNoAxesColumn, FileText, LineChart } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import Figura3D from "./Figura3D";
import Tarjeta from "./Tarjeta";

const COSAS = [
  { f: "paneles", Icono: ChartNoAxesColumn, t: "Cada paso, a la vista", d: "Estados claros para saber en qué punto está cada flujo." },
  { f: "documentos", Icono: FileText, t: "Documentos y archivos", d: "Organiza avisos, registros y documentos con reglas claras en lugar de pasos manuales." },
  { f: "avisos", Icono: BellRing, t: "Avisos automáticos", d: "Recibe la información cuando toca, sin tener que acordarte de comprobarla." },
];

export default function Control() {
  return (
    <section className="nx-seccion">
      <Reveal className="nx-encabezado">
        <p className="nx-insignia"><LineChart size={14} aria-hidden /> Seguimiento</p>
        <h2 className="nx-h2 mixto">Todo lo que necesitas <em>para llevar</em><br /><em>el trabajo diario</em> en un solo flujo</h2>
        <p className="nx-entradilla">Ves lo que se ha hecho, lo que falta y a quién le toca.</p>
      </Reveal>
      <div className="nx-control grid gap-5 md:grid-cols-3">
        {COSAS.map(({ f, Icono, t, d }, i) => (
          <div key={f}>
            <Tarjeta delay={i * 0.12}><Figura3D nombre={f} alt={t} demora={i * -1.7} className="p-3" /></Tarjeta>
            <h3 className="nx-control-t"><Icono size={15} aria-hidden /> {t}</h3>
            <p className="nx-control-d">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
