"use client";
// Efectos globales: barra de avance de lectura y luz que sigue al cursor sobre las zonas marcadas con data-luz.
import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Efectos() {
  const { scrollYProgress } = useScroll();
  const avance = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let id = 0;
    let ultimo: PointerEvent | null = null;
    const aplicar = () => {
      id = 0;
      const e = ultimo;
      if (!e) return;
      const zona = (e.target as Element | null)?.closest?.<HTMLElement>("[data-luz]");
      if (!zona) return;
      const r = zona.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      zona.style.setProperty("--mx", `${x}px`);
      zona.style.setProperty("--my", `${y}px`);
      // de -1 a 1 respecto al centro, para inclinaciones y miradas
      zona.style.setProperty("--nx", ((x / r.width) * 2 - 1).toFixed(3));
      zona.style.setProperty("--ny", ((y / r.height) * 2 - 1).toFixed(3));
    };
    const mover = (e: PointerEvent) => { ultimo = e; if (!id) id = requestAnimationFrame(aplicar); };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => { window.removeEventListener("pointermove", mover); cancelAnimationFrame(id); };
  }, []);

  return <motion.div className="nx-avance" style={{ scaleX: avance }} aria-hidden />;
}
