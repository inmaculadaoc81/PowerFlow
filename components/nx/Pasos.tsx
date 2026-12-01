import { ArrowUp, Check, FileSpreadsheet, Mail, MessageCircle, Rocket, SlidersHorizontal, Users, Waypoints } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import Tarjeta from "./Tarjeta";

const PASOS = [
  { t: "Entendemos tu proceso", d: "Nos cuentas qué tarea se repite y dónde se pierde tiempo." },
  { t: "Diseñamos el flujo", d: "Definimos pasos, conexiones y responsables." },
  { t: "Lo ponemos en marcha", d: "Configuramos y comprobamos el recorrido completo." },
  { t: "Lo mantenemos al día", d: "Revisamos que siga funcionando y lo ajustamos." },
];

const HERRAMIENTAS = [
  { Icono: Mail, t: "Correo" },
  { Icono: FileSpreadsheet, t: "Hojas de cálculo" },
  { Icono: MessageCircle, t: "WhatsApp" },
  { Icono: Users, t: "CRM" },
];

function Dibujo({ n }: { n: number }) {
  if (n === 0) return (
    <ul className="nx-lista">
      {HERRAMIENTAS.map(({ Icono, t }, i) => (
        <li key={t} style={{ animationDelay: `${i * 1.5}s` }}><Icono size={13} /> {t}<Check size={13} className="ok" /></li>
      ))}
    </ul>
  );
  if (n === 1) return (
    <div className="nx-ondas"><i /><i /><i /><span><SlidersHorizontal size={20} /></span></div>
  );
  if (n === 2) return (
    <div className="w-full">
      <span className="nx-cohete"><Rocket size={24} /></span>
      <p className="nx-orden"><em>Cuando llegue un formulario…</em><b><ArrowUp size={12} /></b></p>
    </div>
  );
  return (
    <div className="nx-consola">
      <p className="puntos"><i /><i /><i /></p>
      <p><span>estado</span> <b>&quot;correcto&quot;</b></p>
      <p><span>pasos</span> 6 de 6</p>
      <p><span>avisos</span> enviados</p>
      <p><span>revisión</span> semanal<i className="cursor" /></p>
    </div>
  );
}

export default function Pasos() {
  return (
    <section id="como-funciona" className="nx-seccion">
      <Reveal className="nx-encabezado">
        <p className="nx-insignia"><Waypoints size={14} aria-hidden /> Entender · Diseñar · Poner en marcha · Mantener</p>
        <h2 className="nx-h2">De la idea al flujo<span>en cuatro pasos</span></h2>
        <p className="nx-entradilla">Partimos de las herramientas que ya usáis, fijamos las reglas y dejamos el recorrido funcionando.</p>
      </Reveal>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PASOS.map((p, i) => (
          <li key={p.t}>
            <Tarjeta delay={i * 0.1}>
              <div className="nx-paso">
                <span className="nx-paso-n">PASO 0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
                <div className="nx-paso-dibujo" aria-hidden><Dibujo n={i} /></div>
              </div>
            </Tarjeta>
          </li>
        ))}
      </ol>
    </section>
  );
}
