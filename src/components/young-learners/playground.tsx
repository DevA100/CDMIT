"use client";

import { useRef, useState } from "react";
import { FloatingShapes } from "./shapes";

type Action = "jump" | "spin" | "grow";

const blocks: { action: Action; label: string; cls: string }[] = [
  { action: "jump", label: "jump", cls: "bg-[#3457d5]" },
  { action: "spin", label: "spin", cls: "bg-[#0f766e]" },
  { action: "grow", label: "grow", cls: "bg-[#c2410c]" },
];

function Robot() {
  return (
    <svg viewBox="0 0 100 120" className="h-40 w-auto" aria-hidden>
      <line x1="50" y1="6" x2="50" y2="18" stroke="#f0af17" strokeWidth="3" />
      <circle cx="50" cy="6" r="5" fill="#f0af17" />
      <rect x="20" y="18" width="60" height="44" rx="12" fill="#f7f8f5" />
      <circle cx="38" cy="40" r="6" fill="#071d5c" />
      <circle cx="62" cy="40" r="6" fill="#071d5c" />
      <path d="M40 52q10 8 20 0" stroke="#071d5c" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="28" y="66" width="44" height="36" rx="10" fill="#f0af17" />
      <circle cx="50" cy="84" r="6" fill="#071d5c" />
      <rect x="12" y="70" width="10" height="24" rx="5" fill="#f7f8f5" />
      <rect x="78" y="70" width="10" height="24" rx="5" fill="#f7f8f5" />
      <rect x="34" y="102" width="10" height="14" rx="3" fill="#f7f8f5" />
      <rect x="56" y="102" width="10" height="14" rx="3" fill="#f7f8f5" />
    </svg>
  );
}

/** Interactive project preview: tap a code block and the robot runs it. Decorative; no data is stored. */
export function YlPlayground({ className = "" }: { className?: string }) {
  const [run, setRun] = useState<{ action: Action; id: number } | null>(null);
  const [score, setScore] = useState(0);
  const counter = useRef(0);

  function play(action: Action) {
    counter.current += 1;
    setRun({ action, id: counter.current });
    setScore((s) => s + 10);
  }

  return (
    <div
      role="group"
      aria-label="Interactive coding preview. Choose a block to make the robot move."
      className={`relative min-h-[22rem] overflow-hidden rounded-card bg-navy-900 text-white sm:min-h-[26rem] ${className}`}
      style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
    >
      <FloatingShapes />
      <div className="absolute left-4 top-4 z-10 w-40 space-y-1">
        <div className="rounded-t-2xl bg-gold-500 px-3 py-2 text-sm font-medium text-navy-900">when ▶ clicked</div>
        {blocks.map((b) => (
          <button
            key={b.action}
            type="button"
            onClick={() => play(b.action)}
            aria-label={`Run block: ${b.label}`}
            className={`ml-3 block w-[calc(100%-0.75rem)] rounded-md px-3 py-2.5 text-left text-sm font-medium text-white shadow-sm transition-transform hover:translate-x-1 motion-reduce:transition-none ${b.cls}`}
          >
            {b.label}
          </button>
        ))}
      </div>
      <p className="absolute right-4 top-4 z-10 rounded-md bg-white/10 px-3 py-1.5 text-sm font-medium tabular-nums" aria-live="polite">
        Score {score}
      </p>
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center pl-24 sm:pl-12">
        <div key={run?.id ?? 0} className={run ? `yl-${run.action}` : ""}>
          <div className="yl-bob"><Robot /></div>
        </div>
        {run && (
          <span key={`s${run.id}`} aria-hidden className="yl-pop absolute -top-2 text-xl font-semibold text-gold-400">
            +10
          </span>
        )}
      </div>
    </div>
  );
}
