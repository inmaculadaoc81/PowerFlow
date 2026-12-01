/** Logo de PowerFlow: la órbita del diseño nuevo unida al rayo con nodos conectados del logo de siempre. */
export default function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="pfRayo" x1="0.8" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#8fe9ff" /><stop offset=".45" stopColor="#3b78ff" /><stop offset="1" stopColor="#ff4f9a" /></linearGradient>
        <linearGradient id="pfAro" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#ff4f9a" /><stop offset=".45" stopColor="#3b78ff" /><stop offset="1" stopColor="#a9ccff" /></linearGradient>
      </defs>
      {/* órbita */}
      <ellipse cx="32" cy="33" rx="29.5" ry="13.5" fill="none" stroke="url(#pfAro)" strokeWidth="3" strokeLinecap="round" transform="rotate(-27 32 33)" strokeDasharray="108 24" />
      {/* conexiones y nodos */}
      <path d="M12 21 H23 L27 27 M11 44 H21 L26 38 M38 33 H51" fill="none" stroke="#dce8ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4.5" y="16.5" width="9" height="9" rx="2.6" fill="#0a1030" stroke="#fff" strokeWidth="2.2" />
      <rect x="3.5" y="39.5" width="9" height="9" rx="2.6" fill="#ff4f9a" stroke="#fff" strokeWidth="2.2" />
      <rect x="49" y="28.5" width="9" height="9" rx="2.6" fill="#0a1030" stroke="#fff" strokeWidth="2.2" />
      {/* rayo */}
      <path d="M40.5 3.5 L19.5 36.5 H30.5 L24.5 60.5 L47 25.5 H35.5 Z" fill="url(#pfRayo)" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}
