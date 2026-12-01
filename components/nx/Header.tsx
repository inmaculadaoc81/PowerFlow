"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import Nombre from "./Nombre";
import { MARCA, WA } from "@/lib/site";

const ENLACES = [
  { t: "Plataforma", h: "/#nucleo" },
  { t: "Soluciones", h: "/#soluciones" },
  { t: "Cómo funciona", h: "/#como-funciona" },
  { t: "Casos de uso", h: "/#casos" },
  { t: "Calculadora", h: "/#calculadora" },
  { t: "Blog", h: "/blog" },
  { t: "Contacto", h: "/#contacto" },
];

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const [solida, setSolida] = useState(false);

  useEffect(() => {
    const f = () => setSolida(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`nx-cabecera ${solida || abierto ? "nx-cabecera-solida" : ""}`}>
      <div className="nx-cabecera-fila">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setAbierto(false)}>
          <Logo size={40} />
          <span className="nx-nombre" aria-label={MARCA}><Nombre /></span>
        </Link>
        <nav className="nx-menu">{ENLACES.map((l) => <Link key={l.h} href={l.h}>{l.t}</Link>)}</nav>
        <div className="flex items-center gap-2">
          <Link href="/#cita" className="nx-boton nx-boton-azul nx-boton-peq" onClick={() => setAbierto(false)}>
            Agendar cita <ArrowUpRight size={15} aria-hidden />
          </Link>
          <button className="nx-boton-menu" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
            {abierto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {abierto && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="nx-menu-movil">
            {ENLACES.map((l) => <Link key={l.h} href={l.h} onClick={() => setAbierto(false)}>{l.t}</Link>)}
            <a href={WA} target="_blank" rel="noopener noreferrer" className="nx-boton nx-boton-cristal mt-4 justify-center">Escribir por WhatsApp</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
