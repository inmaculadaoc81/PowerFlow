/* eslint-disable @next/next/no-img-element -- imágenes propias ya optimizadas */

/** Objeto 3D (modelado y exportado como dos imágenes): la base quieta y encima la pieza que flota. */
export default function Figura3D({ nombre, alt, className = "", demora = 0 }: { nombre: string; alt: string; className?: string; demora?: number }) {
  return (
    <div className={`nx-fig ${className}`} role="img" aria-label={alt}>
      <img src={`/3d/${nombre}-base.webp`} alt="" width={900} height={720} loading="lazy" decoding="async" />
      <span className="nx-capa-flota">
        <img src={`/3d/${nombre}-flota.webp`} alt="" width={900} height={720} loading="lazy" decoding="async" className="nx-flota" style={{ animationDelay: `${demora}s` }} />
      </span>
    </div>
  );
}
