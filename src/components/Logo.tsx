type Props = { className?: string; light?: boolean };

/** Reproduction vectorielle du logo HELIHOU (cercle + H orange). */
export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#0c4080" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M44 12a24 24 0 0 1 10 12" fill="none" stroke="#0c4080" strokeWidth="5" />
      <g transform="skewX(-8) translate(4 0)">
        <path d="M18 18h8v10h12V18h8v28h-8V35H26v11h-8z" fill="#f39a1e" />
        <path d="M14 33l34-6v5l-34 6z" fill="#fff" />
      </g>
    </svg>
  );
}

export default function Logo({ className = "", light = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${
            light ? "text-white" : "text-navy-700"
          }`}
        >
          Helihou
        </span>
        <span className="self-end font-display text-sm font-bold text-brand-orange -mt-0.5">sarl</span>
      </span>
    </span>
  );
}
