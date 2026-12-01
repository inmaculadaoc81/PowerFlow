"use client";
// Fondo de la portada: polvo de luz que flota despacio.
import { useCallback } from "react";
import { useLienzo } from "./useLienzo";

const azar = (i: number) => { const v = Math.sin(i * 91.73) * 43758.5453; return v - Math.floor(v); };
const COLORES = ["120,170,255", "120,170,255", "255,255,255", "255,200,110", "110,140,255", "190,255,170"];

export default function Cielo({ className }: { className?: string }) {
  const dibujar = useCallback((c: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    for (let i = 0; i < 90; i++) {
      const x = (azar(i) * w + Math.sin(t * 0.13 + i) * 14 + w) % w;
      const y = (azar(i + 7) * h - t * (3 + azar(i + 3) * 7) + h * 100) % h;
      const brillo = 0.12 + 0.5 * azar(i + 11) * (0.6 + 0.4 * Math.sin(t * (0.6 + azar(i)) + i * 2));
      const r = 0.6 + azar(i + 5) * 1.8;
      const color = COLORES[i % COLORES.length];
      c.fillStyle = `rgba(${color},${brillo * 0.22})`;
      c.beginPath(); c.arc(x, y, r * 3.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = `rgba(${color},${brillo})`;
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
  }, []);
  const ref = useLienzo(dibujar, { fps: 20, densidad: 1 });
  return <canvas ref={ref} className={className} aria-hidden />;
}
