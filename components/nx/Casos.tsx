"use client";
// «Así se ve en el día a día»: tres casos con un recorrido que avanza paso a paso.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Archive, Bell, CalendarClock, Check, CheckCircle2, ClipboardList, Database, FileText, Inbox, ListChecks, MessageSquare, Send, UserCheck, Workflow } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";

const CASOS = [
  { id: "aprobaciones", etiqueta: "Aprobaciones", titulo: "Una solicitud, aprobada sin perseguir a nadie", pasos: [
    { Icono: Inbox, t: "Solicitud", d: "Llega por formulario o correo y se registra sola." },
    { Icono: UserCheck, t: "Responsable", d: "Quien decide recibe el aviso con todo lo necesario." },
    { Icono: CheckCircle2, t: "Aprobada", d: "La decisión queda anotada y se comunica al momento." },
    { Icono: Archive, t: "Archivada", d: "Todo se guarda en su sitio para consultarlo después." }] },
  { id: "documentos", etiqueta: "Documentos y formularios", titulo: "Rellenas una vez y el documento sale solo", pasos: [
    { Icono: ClipboardList, t: "Formulario", d: "Los datos se piden una sola vez." },
    { Icono: Database, t: "Datos", d: "Se comprueban y pasan a tus herramientas." },
    { Icono: FileText, t: "Documento", d: "Se genera con esos datos, sin copiar y pegar." },
    { Icono: Send, t: "Envío", d: "Llega a quien corresponde y queda registrado." }] },
  { id: "avisos", etiqueta: "Recordatorios y seguimiento", titulo: "Cada plazo avisa a quien toca y se ve el estado", pasos: [
    { Icono: CalendarClock, t: "Plazo", d: "Cada tarea tiene su fecha y su responsable." },
    { Icono: Bell, t: "Aviso", d: "El recordatorio sale solo antes de que venza." },
    { Icono: MessageSquare, t: "Respuesta", d: "La contestación se recoge junto a la tarea." },
    { Icono: ListChecks, t: "Estado", d: "De un vistazo se ve qué falta y quién lo lleva." }] },
];

export default function Casos() {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const visible = useInView(ref, { margin: "-20% 0px" });
  const [caso, setCaso] = useState(0);
  const [paso, setPaso] = useState(0);
  const [elegido, setElegido] = useState(false);
  const c = CASOS[caso];

  // avanza solo; al terminar un caso pasa al siguiente, salvo que se haya elegido uno
  useEffect(() => {
    if (!visible || quieto) return;
    const id = setTimeout(() => {
      if (paso < 3) setPaso(paso + 1);
      else { setPaso(0); if (!elegido) setCaso((caso + 1) % CASOS.length); }
    }, paso < 3 ? 2100 : 3000);
    return () => clearTimeout(id);
  }, [paso, caso, visible, quieto, elegido]);

  return (
    <section id="casos" className="nx-seccion">
      <Reveal className="nx-encabezado">
        <p className="nx-insignia"><Workflow size={14} aria-hidden /> Casos de uso</p>
        <h2 className="nx-h2">Así se ve en el día a día<span>de tu equipo.</span></h2>
      </Reveal>
      <div ref={ref}>
        <div role="tablist" className="nx-pestanas">
          {CASOS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === caso} onClick={() => { setCaso(i); setPaso(0); setElegido(true); }}>
              {i === caso && <motion.span layoutId="nx-caso" className="nx-pestana-activa" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{x.etiqueta}</span>
            </button>
          ))}
        </div>
        <div className="nx-tarjeta nx-casos" data-luz>
          <AnimatePresence mode="wait">
            <motion.div key={c.id} initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, filter: "blur(6px)" }} transition={{ duration: 0.35 }}>
              <p className="nx-caso-titulo">{c.titulo}</p>
              <ol className="nx-recorrido">
                <li className="nx-via" aria-hidden><i style={{ transform: `scaleX(${paso / 3})` }} /></li>
                {c.pasos.map(({ Icono, t, d }, i) => (
                  <li key={t} className={i === paso ? "actual" : i < paso ? "hecho" : ""}>
                    <button type="button" onClick={() => { setPaso(i); setElegido(true); }} aria-label={`Paso ${i + 1}: ${t}`}>
                      <Icono size={26} strokeWidth={1.6} />
                      {i < paso && <em><Check size={11} strokeWidth={3} /></em>}
                    </button>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
