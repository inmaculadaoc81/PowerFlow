"use client";
// Calculadora de tiempo: solo hace cuentas con lo que escribe la persona. No promete resultados.
import { useState } from "react";
import { ArrowUpRight, Calculator, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import Cuenta from "./Cuenta";

const SEMANAS_MES = 52 / 12;

function Deslizador({ t, v, min, max, paso, unidad, cambiar }: { t: string; v: number; min: number; max: number; paso: number; unidad: string; cambiar: (n: number) => void }) {
  const lleno = ((v - min) / (max - min)) * 100;
  return (
    <label className="nx-deslizador">
      <span><span>{t}</span><b>{v.toLocaleString("es-ES")} {unidad}</b></span>
      <input type="range" min={min} max={max} step={paso} value={v} onChange={(e) => cambiar(Number(e.target.value))} style={{ background: `linear-gradient(90deg, #3f7cff ${lleno}%, rgba(255,255,255,.12) ${lleno}%)` }} />
    </label>
  );
}

export default function Calculadora() {
  const [veces, setVeces] = useState(60);
  const [minutos, setMinutos] = useState(8);
  const [parte, setParte] = useState(70);

  const horasHoy = (veces * minutos * SEMANAS_MES) / 60;
  const horas = Math.round((horasHoy * parte) / 100);
  const jornadas = horas / 8;
  const mensaje = `Hola, he usado la calculadora: hacemos una tarea ${veces} veces por semana, ${minutos} minutos cada una. Quiero ver cómo automatizarla.`;

  return (
    <section id="calculadora" className="nx-seccion">
      <Reveal className="nx-encabezado">
        <p className="nx-insignia"><Calculator size={14} aria-hidden /> Calculadora</p>
        <h2 className="nx-h2">¿Cuánto tiempo se va<span className="azul">en una tarea repetitiva?</span></h2>
        <p className="nx-entradilla">Pon los números de una tarea de tu equipo y mira lo que suma al mes.</p>
      </Reveal>
      <Reveal y={40}>
        <div className="nx-tarjeta nx-calc" data-luz>
          <div className="space-y-8">
            <Deslizador t="Veces que se hace a la semana" v={veces} min={5} max={500} paso={5} unidad="veces" cambiar={setVeces} />
            <Deslizador t="Minutos cada vez" v={minutos} min={1} max={60} paso={1} unidad="min" cambiar={setMinutos} />
            <Deslizador t="Parte que crees que podría hacerse sola" v={parte} min={10} max={100} paso={5} unidad="%" cambiar={setParte} />
          </div>
          <div className="nx-resultado" aria-live="polite">
            <p>Podrías recuperar al mes</p>
            <b><Cuenta valor={horas} sufijo=" h" /></b>
            <p className="mt-1">unas <strong><Cuenta valor={jornadas} decimales={1} /></strong> jornadas de 8 horas</p>
            <div className="nx-comparar">
              <p><span>Hoy</span><i><em style={{ width: "100%" }} /></i><span>{Math.round(horasHoy).toLocaleString("es-ES")} h</span></p>
              <p><span>Después</span><i><em className="verde" style={{ width: `${100 - parte}%` }} /></i><span>{Math.round(horasHoy - horas).toLocaleString("es-ES")} h</span></p>
            </div>
            <a href={`https://api.whatsapp.com/send?phone=34696660598&text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener noreferrer" className="nx-boton nx-boton-azul mt-6 w-full justify-center">
              <MessageCircle size={17} aria-hidden /> Contarnos esta tarea <ArrowUpRight size={15} aria-hidden />
            </a>
            <small>Es una cuenta orientativa con tus datos, no un resultado garantizado: cada proceso es distinto.</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
