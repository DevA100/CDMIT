/** Faint circuit motif echoing the logo. Purely decorative. */
export function CircuitBackdrop() {
  const line = "stroke-navy-900/10";
  return (
    <svg aria-hidden viewBox="0 0 800 600" fill="none" preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-full max-w-5xl">
      <g strokeWidth="2" className={line}>
        <path d="M800 90H520l-44 44H300" />
        <path d="M800 300H600l-50 50H380l-40 40" />
        <path d="M800 500H560l-40-40H420" />
      </g>
      <g strokeWidth="2" className="stroke-gold-500/60" fill="none">
        <circle cx="288" cy="134" r="8" /><circle cx="328" cy="390" r="8" /><circle cx="408" cy="460" r="8" />
      </g>
      <path d="M800 90H520l-44 44H300" className="circuit-pulse stroke-gold-500" strokeWidth="3" strokeLinecap="round" />
      <path d="M800 300H600l-50 50H380l-40 40" className="circuit-pulse stroke-gold-500" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: "-2.5s" }} />
    </svg>
  );
}
