"use client";
// El panel de la portada, vivo: el flujo avanza de nodo en nodo, llegan avisos y se puede cambiar el periodo.
// Todas las cifras son de EJEMPLO y así se indica en el propio panel.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Activity, Bell, BellRing, Bot, Check, ClipboardList, Clock, Database, FileText, GitBranch, LayoutGrid, Plug, SlidersHorizontal, Sparkles, Target, TrendingUp, UserCheck, Zap } from "lucide-react";
import Logo from "./Logo";
import Cuenta from "./Cuenta";

const MENU = [LayoutGrid, Zap, Bot, GitBranch, Activity, Plug, SlidersHorizontal];

const PERIODOS = [
  { id: "Hoy", flujos: 24, tareas: 1284, horas: 18, bien: 98.6, pasos: 1432, nodos: [24, 22, 18, 8, 6, 12], barras: [22, 30, 26, 41, 35, 48, 44, 58, 72, 90, 78, 66, 54, 61, 47, 52, 39, 45], pico: "12:00", picoN: 214 },
  { id: "7 días", flujos: 24, tareas: 6410, horas: 86, bien: 98.2, pasos: 5218, nodos: [138, 131, 104, 41, 29, 76], barras: [34, 46, 52, 60, 48, 22, 18, 40, 55, 66, 90, 70, 28, 20, 44, 58, 63, 71], pico: "Jueves", picoN: 1942 },
  { id: "30 días", flujos: 27, tareas: 12840, horas: 186, bien: 98.6, pasos: 11432, nodos: [512, 498, 441, 163, 120, 305], barras: [18, 24, 31, 29, 38, 45, 41, 52, 58, 55, 64, 71, 68, 77, 90, 83, 86, 88], pico: "Semana 4", picoN: 3120 },
];

const NODOS = [
  { Icono: ClipboardList, t: "Formularios", e: "Entrando", color: "#2fd6a8", arco: 88 },
  { Icono: Sparkles, t: "Datos listos", e: "Completados", color: "#2fd6a8", arco: 78 },
  { Icono: Target, t: "Asignación", e: "En curso", color: "#4d8dff", arco: 60 },
  { Icono: UserCheck, t: "Aprobación", e: "En espera", color: "#f4b13e", arco: 42 },
  { Icono: Database, t: "Documentos", e: "Por revisar", color: "#f2607d", arco: 30 },
  { Icono: BellRing, t: "Avisos", e: "Enviados", color: "#79b2ff", arco: 66 },
];

const FLUJOS = [
  { t: "Alta de clientes", v: 82, n: "248 pasos" },
  { t: "Facturas recibidas", v: 64, n: "187 pasos" },
  { t: "Recordatorios", v: 47, n: "96 pasos" },
];
const IDEAS = [
  { Icono: Activity, t: "Las aprobaciones tardan más: añadir un recordatorio", n: "Alta", color: "#f2607d" },
  { Icono: FileText, t: "Dos flujos piden los mismos datos: unirlos", n: "Media", color: "#f4b13e" },
];
const AVISOS = [
  { Icono: ClipboardList, t: "Formulario recibido", d: "Se ha creado la ficha" },
  { Icono: UserCheck, t: "Aprobación pendiente", d: "Recordatorio enviado" },
  { Icono: FileText, t: "Documento generado", d: "Guardado en su carpeta" },
  { Icono: Check, t: "Tarea completada", d: "El equipo ya lo sabe" },
];

export default function Tablero() {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const aLaVista = useInView(ref, { margin: "-15% 0px" });
  const [periodo, setPeriodo] = useState(0);
  const [paso, setPaso] = useState(2);
  const [aviso, setAviso] = useState(-1);
  const [barra, setBarra] = useState<number | null>(null);
  const p = PERIODOS[periodo];

  // el flujo avanza solo mientras el panel se ve
  useEffect(() => {
    if (!aLaVista || quieto) return;
    const id = setInterval(() => { setPaso((v) => (v + 1) % NODOS.length); setAviso((v) => v + 1); }, 2200);
    return () => clearInterval(id);
  }, [aLaVista, quieto]);

  // se presenta inclinado y se endereza al bajar
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.18"] });
  const s = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  const rotateX = useTransform(s, [0.35, 1], [16, 0]);
  const scale = useTransform(s, [0.35, 1], [0.93, 1]);

  const mayor = p.barras.indexOf(Math.max(...p.barras));
  const sel = barra ?? mayor;
  const actual = aviso >= 0 ? AVISOS[aviso % AVISOS.length] : null;

  return (
    <div ref={ref} className="nx-tablero-caja">
      <motion.div className="nx-tablero" style={quieto ? undefined : { rotateX, scale, transformPerspective: 1400 }}>
        <aside className="nx-lateral" aria-hidden>
          <Logo size={26} />
          {MENU.map((I, i) => <span key={i} className={i === 0 ? "activo" : ""}><I size={15} /></span>)}
        </aside>

        <div className="min-w-0 flex-1">
          <div className="nx-tab-cabecera">
            <div>
              <p className="nx-tab-titulo">Centro de automatización</p>
              <p className="nx-tab-sub">Flujos, avisos y cada paso a la vista.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="nx-periodos" role="group" aria-label="Periodo del ejemplo">
                {PERIODOS.map((x, i) => (
                  <button key={x.id} type="button" aria-pressed={i === periodo} onClick={() => { setPeriodo(i); setBarra(null); }}>
                    {x.id}
                  </button>
                ))}
              </div>
              <span className="nx-campana" aria-hidden><Bell size={14} /><i /></span>
              <span className="nx-ejemplo">Datos de ejemplo</span>
            </div>
          </div>

          <div className="nx-cifras">
            <div className="nx-cifra"><p><span><Zap size={13} /></span>Flujos en marcha</p><b><Cuenta valor={p.flujos} /></b></div>
            <div className="nx-cifra"><p><span><Check size={13} /></span>Tareas completadas</p><b><Cuenta valor={p.tareas} /></b></div>
            <div className="nx-cifra"><p><span><Clock size={13} /></span>Horas ahorradas</p><b><Cuenta valor={p.horas} sufijo=" h" /></b></div>
            <div className="nx-cifra rosa"><p><span><Target size={13} /></span>Sin incidencias</p><b><Cuenta valor={p.bien} decimales={1} sufijo=" %" /></b></div>
          </div>

          <div className="nx-mapa">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div><p className="nx-bloque-titulo">Mapa del flujo</p><p className="nx-tab-sub">Solicitud → aprobación → aviso</p></div>
              <div className="nx-leyenda" aria-hidden>
                <span style={{ color: "#8ab8ff" }}>En marcha</span><span style={{ color: "#3fe0b0" }}>Activo</span><span style={{ color: "#f6c058" }}>En espera</span><span style={{ color: "#ff7d96" }}>Revisar</span>
              </div>
            </div>
            <ol className="nx-nodos">
              {NODOS.map(({ Icono, t, e, color, arco }, i) => (
                <li key={t} className={i < paso ? "hecho" : ""}>
                  <button type="button" className={`nx-nodo ${i === paso ? "activo" : ""}`} onClick={() => setPaso(i)} aria-label={`Ver el paso ${t}`}>
                    <svg viewBox="0 0 64 64" aria-hidden>
                      <circle cx="32" cy="32" r="29" fill="none" stroke="rgba(255,255,255,.09)" strokeWidth="2.5" />
                      <circle cx="32" cy="32" r="29" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" pathLength={100} strokeDasharray={`${arco} 100`} className={i === paso ? "nx-gira" : ""} />
                    </svg>
                    <Icono size={19} />
                  </button>
                  <b><Cuenta valor={p.nodos[i]} /></b>
                  <span className="nx-nodo-t">{t}</span>
                  <span className="nx-nodo-e" style={{ color: i === paso ? "#9cc2ff" : color }}>● {i === paso ? "Ahora" : e}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="nx-abajo">
            <div className="nx-bloque rosa">
              <p className="nx-bloque-titulo">Flujos activos</p>
              {FLUJOS.map((f, i) => (
                <div key={f.t} className="mt-3">
                  <p className="flex items-center justify-between gap-2 text-[11.5px]"><span>{f.t} <em className="nx-corriendo">En marcha</em></span><span>{f.v} %</span></p>
                  <span className="nx-barra"><i style={{ width: `${f.v}%`, animationDelay: `${i * 0.25}s` }} /></span>
                  <p className="mt-1 text-[10px] text-white/55">{f.n}</p>
                </div>
              ))}
            </div>
            <div className="nx-bloque azul">
              <p className="nx-bloque-titulo">Rendimiento</p>
              <p className="nx-grande"><Cuenta valor={p.pasos} /> <small>pasos</small> <em className="nx-sube-pct"><TrendingUp size={11} /> 14,2 %</em></p>
              <div className="nx-columnas" onPointerLeave={() => setBarra(null)}>
                {p.barras.map((v, i) => (
                  <i key={i} className={i === sel ? "sel" : ""} style={{ height: `${v}%` }} onPointerEnter={() => setBarra(i)} />
                ))}
                <span className="nx-globo" style={{ left: `${Math.min(82, Math.max(18, ((sel + 0.5) / p.barras.length) * 100))}%` }}>
                  {sel === mayor ? `${p.pico} · pico` : `Tramo ${sel + 1}`}
                  <b>{Math.round((p.barras[sel] / p.barras[mayor]) * p.picoN).toLocaleString("es-ES")} pasos</b>
                </span>
              </div>
            </div>
            <div className="nx-bloque">
              <p className="nx-bloque-titulo flex items-center gap-2"><span className="nx-mini"><Sparkles size={12} /></span> Mejoras sugeridas</p>
              {IDEAS.map(({ Icono, t, n, color }) => (
                <div key={t} className="nx-idea">
                  <span style={{ color }}><Icono size={13} /></span>
                  <p>{t}</p>
                  <em style={{ color, borderColor: `${color}55`, background: `${color}18` }}>{n}</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* avisos que van llegando sobre el panel */}
      <div className="nx-aviso-zona" aria-hidden>
        <AnimatePresence mode="wait">
          {actual && aLaVista && (
            <motion.div key={aviso} className="nx-aviso" initial={{ opacity: 0, x: 40, scale: 0.94 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 24, scale: 0.97 }} transition={{ duration: 0.35 }}>
              <span><actual.Icono size={15} /></span>
              <p><b>{actual.t}</b>{actual.d}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
