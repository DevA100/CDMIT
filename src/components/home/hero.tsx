"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const phases = ["Learn", "Build", "Lead"] as const;
const DURATION = 5000;

type Ctx = { phase: number; setPhase: (n: number) => void; playing: boolean; setPlaying: (b: boolean) => void };
const PhaseContext = createContext<Ctx | null>(null);

const reduceQuery = "(prefers-reduced-motion: reduce)";

/** Reduced-motion preference. The server snapshot is false, so hydration always matches. */
function useReduce() {
  return useSyncExternalStore(
    (notify) => {
      const m = window.matchMedia(reduceQuery);
      m.addEventListener("change", notify);
      return () => m.removeEventListener("change", notify);
    },
    () => window.matchMedia(reduceQuery).matches,
    () => false,
  );
}

function usePhase() {
  const c = useContext(PhaseContext);
  if (!c) throw new Error("Hero components must be used inside HeroPhaseProvider");
  return c;
}

/** Keeps the headline highlight and the showcase on the same step. */
export function HeroPhaseProvider({ children }: { children: React.ReactNode }) {
  const reduce = useReduce();
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const auto = playing && !reduce;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setPhase((p) => (p + 1) % phases.length), DURATION);
    return () => clearTimeout(t);
  }, [auto, phase]);

  return <PhaseContext.Provider value={{ phase, setPhase, playing, setPlaying }}>{children}</PhaseContext.Provider>;
}

export function HeroTitle() {
  const { phase } = usePhase();
  return (
    <h1 className="text-display" aria-label="Learn. Build. Lead.">
      {phases.map((w, i) => (
        <span key={w} className="block">
          <span
            className="bg-no-repeat transition-[background-size] duration-700 motion-reduce:transition-none"
            style={{
              backgroundImage: "linear-gradient(#f0af17, #f0af17)",
              backgroundPosition: "0 92%",
              backgroundSize: phase === i ? "100% 0.14em" : "0% 0.14em",
            }}
          >
            {w}.
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}

/* ---------- Scenes ---------- */

type Rm = { rm: boolean };

function Learn({ rm }: Rm) {
  const muted = "text-white/50";
  const kw = "text-[#9db2ff]";
  const fn = "text-gold-400";
  const lines: React.ReactNode[] = [
    <span key="a" className={muted}>{"// your first line of code"}</span>,
    <span key="b"><span className={kw}>const</span> skill = <span className={fn}>learn</span>(&quot;web&quot;);</span>,
    <span key="c"><span className={kw}>const</span> project = <span className={fn}>build</span>(skill);</span>,
    <span key="d" className="text-gold-400">{"// ready to ship ✓"}</span>,
  ];
  return (
    <div className="h-full border border-white/15 bg-navy-950/70 p-4 font-mono text-[11px] leading-6 sm:p-5 sm:text-sm sm:leading-8">
      {lines.map((l, i) => (
        <motion.p key={i} className="flex gap-3 whitespace-pre" initial={rm ? false : { opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.6, duration: 0.3 }}>
          <span className="w-4 select-none text-right text-white/30">{i + 1}</span>
          <span>{l}</span>
        </motion.p>
      ))}
      <motion.span className="ml-7 inline-block h-4 w-2 bg-gold-500 align-middle"
        animate={rm ? undefined : { opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }} />
    </div>
  );
}

function Build({ rm }: Rm) {
  const pop = (d: number) => ({
    initial: rm ? (false as const) : { opacity: 0, scale: 0.85, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { delay: d, duration: 0.35 },
  });
  const bars = [40, 65, 50, 80, 60, 95];
  return (
    <div className="flex h-full flex-col overflow-hidden bg-paper text-ink">
      <motion.div {...pop(0.1)} className="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2">
        <span className="size-2 rounded-full bg-navy-900/30" /><span className="size-2 rounded-full bg-navy-900/30" /><span className="size-2 rounded-full bg-navy-900/30" />
        <span className="ml-2 h-3 flex-1 rounded-sm bg-paper-deep" />
      </motion.div>
      <div className="grid flex-1 grid-cols-[22%_1fr] gap-3 p-3">
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => <motion.div key={i} {...pop(0.3 + i * 0.1)} className={cn("h-3 rounded-sm", i === 0 ? "bg-navy-900" : "bg-navy-100")} />)}
        </div>
        <div className="flex flex-col gap-3">
          <motion.div {...pop(0.4)} className="h-4 w-2/3 rounded-sm bg-navy-900" />
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => <motion.div key={i} {...pop(0.6 + i * 0.15)} className="h-10 border border-line bg-white sm:h-14"><div className="m-2 h-2 w-1/2 rounded-sm bg-gold-500" /></motion.div>)}
          </div>
          <div className="flex flex-1 items-end gap-1.5 border-b border-line">
            {bars.map((h, i) => (
              <motion.div key={i} className="flex-1 bg-[#3457d5]" style={{ height: `${h}%`, transformOrigin: "bottom" }}
                initial={rm ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.1 + i * 0.1, duration: 0.4 }} />
            ))}
          </div>
          <motion.span {...pop(2)} className="self-start rounded-sm bg-gold-500 px-3 py-1 text-xs font-semibold text-navy-900">Deploy</motion.span>
        </div>
      </div>
    </div>
  );
}

function Lead({ rm }: Rm) {
  const nodes = [
    { x: 70, y: 56, l: "Careers" }, { x: 330, y: 56, l: "Businesses" },
    { x: 70, y: 204, l: "Technology" }, { x: 330, y: 204, l: "Solutions" },
  ];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" style={{ fontFamily: "var(--font-sans)" }}>
      {nodes.map((n, i) => (
        <motion.line key={n.l} x1={200} y1={130} x2={n.x} y2={n.y} stroke="rgba(255,255,255,0.5)" strokeWidth={1.5}
          initial={rm ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 + i * 0.25, duration: 0.5 }} />
      ))}
      {nodes.map((n, i) => (
        <motion.g key={n.l} initial={rm ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.25 }}>
          <circle cx={n.x} cy={n.y} r={9} fill="#071d5c" stroke="#fff" strokeWidth={2} />
          <text x={n.x} y={n.y + (n.y < 130 ? -18 : 28)} textAnchor="middle" fill="#fff" fontSize={14}>{n.l}</text>
        </motion.g>
      ))}
      <motion.circle cx={200} cy={130} fill="none" stroke="#f0af17" strokeWidth={2}
        animate={rm ? { r: 24, opacity: 0.5 } : { r: [16, 34], opacity: [0.7, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }} />
      <circle cx={200} cy={130} r={16} fill="#f0af17" />
    </svg>
  );
}

const chips = [
  { t: "React", cls: "-left-2 top-10 sm:-left-8", d: "6s" },
  { t: "Python", cls: "-right-2 top-24 sm:-right-8", d: "7.5s" },
  { t: "Figma", cls: "-left-1 bottom-28 hidden sm:block sm:-left-10", d: "8s" },
  { t: "Cloud", cls: "right-6 -bottom-4", d: "6.5s" },
];

export function HeroStage() {
  const { phase, setPhase, playing, setPlaying } = usePhase();
  const rm = useReduce();
  const auto = playing && !rm;
  const Scene = [Learn, Build, Lead][phase];

  return (
    <div role="group" aria-label="CDMIT showcase: Learn, Build, Lead" className="relative">
      {chips.map((c) => (
        <span key={c.t} aria-hidden className={cn("hero-float absolute z-10 border border-navy-900 bg-paper px-3 py-1.5 text-xs font-medium shadow-sm", c.cls)}
          style={{ "--d": c.d } as React.CSSProperties}>{c.t}</span>
      ))}
      <div className="overflow-hidden border border-navy-900 bg-navy-900 text-white shadow-[6px_6px_0_0_#f0af17] sm:shadow-[10px_10px_0_0_#f0af17]">
        <div className="flex items-center justify-between border-b border-white/15 px-4 py-3">
          <span aria-hidden className="flex gap-1.5"><i className="size-2.5 rounded-full bg-white/30" /><i className="size-2.5 rounded-full bg-white/30" /><i className="size-2.5 rounded-full bg-gold-500" /></span>
          <span className="text-eyebrow text-gold-400">{phases[phase]}</span>
        </div>
        <div aria-hidden className="relative aspect-[5/4] p-4 sm:aspect-[4/3] sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div key={phase} className="absolute inset-4 sm:inset-6"
              initial={rm ? false : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}
              exit={rm ? { opacity: 0 } : { opacity: 0, x: -14 }} transition={{ duration: 0.3 }}>
              <Scene rm={rm} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-2 border-t border-white/15 px-3 py-2 sm:px-4">
          <ul className="flex flex-1 gap-2">
            {phases.map((p, i) => (
              <li key={p} className="flex-1">
                <button type="button" onClick={() => setPhase(i)} aria-pressed={phase === i}
                  className={cn("w-full py-2 text-left text-sm font-medium", phase === i ? "text-white" : "text-white/55 hover:text-white")}>
                  {p}
                  <span className="mt-1.5 block h-0.5 overflow-hidden bg-white/20">
                    {phase === i && (
                      <span key={`${phase}-${auto}`} className={cn("block h-full w-full bg-gold-500", auto && "hero-progress")}
                        style={{ "--dur": `${DURATION}ms` } as React.CSSProperties} />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {!rm && (
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause animation" : "Play animation"}
              className="grid size-10 shrink-0 place-items-center text-white/80 hover:text-white">
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
