import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import Figura3D from "./Figura3D";
import Tarjeta from "./Tarjeta";

const FUNCIONES = [
  { f: "aprobar", ancho: "ancha", t: "Flujos de aprobación", d: "Solicitudes, gastos y documentos que avanzan sin perseguir a nadie por correo." },
  { f: "orbita", ancho: "estrecha", t: "Conexión de aplicaciones", d: "Haz que Outlook, Teams, SharePoint y otras herramientas compartan información." },
  { f: "capas", ancho: "estrecha", t: "Procesos a medida", d: "Diseñamos flujos adaptados a cómo trabaja tu empresa, no al revés." },
  { f: "flujo", ancho: "ancha", t: "Automatización con Power Automate", d: "Definimos el disparador, las acciones y las excepciones para que cada tarea llegue a quien corresponde." },
];

export default function Funciones() {
  return (
    <section id="soluciones" className="nx-seccion">
      <Reveal className="nx-encabezado">
        <p className="nx-insignia"><Sparkles size={14} aria-hidden /> Soluciones</p>
        <h2 className="nx-h2">Menos tareas mecánicas.<span className="azul">Más trabajo que avanza.</span></h2>
      </Reveal>
      <div className="nx-funciones">
        {FUNCIONES.map((x, i) => (
          <Tarjeta key={x.f} className={x.ancho} delay={(i % 2) * 0.12}>
            <div className="nx-funcion">
              <h3>{x.t}</h3>
              <p>{x.d}</p>
              <Figura3D nombre={x.f} alt={x.t} demora={i * -1.3} className="mt-auto" />
            </div>
          </Tarjeta>
        ))}
      </div>
    </section>
  );
}
