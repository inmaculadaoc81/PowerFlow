import type { Metadata } from "next";
import TarjetaArticulo from "@/components/TarjetaArticulo";
import { listaArticulos, type Articulo } from "@/lib/blog";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Blog de Power Automate y automatización para empresas | PowerFlow",
  description: "Guías claras sobre Microsoft Power Automate: aprobaciones, avisos, correo, Excel, SharePoint y conexión con tu ERP o CRM. PowerFlow, Madrid y toda España.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  let articulos: Articulo[] = [];
  try { articulos = await listaArticulos(); } catch (e) {
    // Al compilar se tolera; en marcha se lanza para que Vercel siga sirviendo la copia anterior.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw e;
  }
  return (
    <main className="pf-blog">
      <div className="nx-encabezado">
        <h1 className="nx-h2">Guías de Power Automate<span className="azul">para empresas.</span></h1>
        <p className="nx-entradilla">Ideas prácticas para dejar de repetir tareas.</p>
      </div>
      {articulos.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articulos.map((a) => <TarjetaArticulo key={a.slug} a={a} />)}</div>
      ) : (
        <p className="text-center text-white/60">Estamos preparando las guías. Vuelve en unos minutos.</p>
      )}
    </main>
  );
}
