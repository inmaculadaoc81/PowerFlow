"use client";

import type { PointerEvent, ReactNode } from "react";
import { Reveal } from "@/components/anim/Reveal";

/** Aparece desenfocada y se aclara; su borde se enciende donde está el cursor. */
export default function Tarjeta({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  function seguir(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
    if (e.pointerType !== "mouse") return;
    e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }
  function soltar(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--px", "0");
    e.currentTarget.style.setProperty("--py", "0");
  }
  return (
    <Reveal delay={delay} y={44} blur className={`h-full ${className}`}>
      <div onPointerMove={seguir} onPointerLeave={soltar} className="nx-tarjeta nx-relieve h-full">{children}</div>
    </Reveal>
  );
}
