"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Mail, X } from "lucide-react";
import { NewsletterForm } from "./newsletter-form";

const DISMISSED_KEY = "cdmit-newsletter-dismissed-until";
const SUBSCRIBED_KEY = "cdmit-newsletter-subscribed";
const SNOOZE_MS = 10 * 24 * 60 * 60 * 1000; // 10 days
const MIN_SCROLL_DWELL_MS = 10_000; // scroll trigger only counts after this long on the page

/** Pages where visitors are filling in a form or reading policy text: never interrupt there. */
const quietRoutes = ["/enrol", "/contact", "/professional/enrol", "/young-learners/enrol", "/privacy"];

const read = (k: string) => { try { return window.localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { window.localStorage.setItem(k, v); } catch { /* storage unavailable */ } };

function shouldStayQuiet() {
  return !!read(SUBSCRIBED_KEY) || Number(read(DISMISSED_KEY) ?? 0) > Date.now();
}

const chips = [
  { t: "Careers", cls: "left-0 top-2", d: "6s" },
  { t: "Scholarships", cls: "right-0 top-14", d: "7.5s" },
  { t: "AI", cls: "left-6 top-[6.5rem]", d: "8s" },
  { t: "Software", cls: "right-2 bottom-2", d: "6.5s" },
];

function Dialog({ onClosed }: { onClosed: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="nl-title"
      onClose={onClosed}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="nl-dialog fixed inset-0 m-auto h-fit max-h-[92dvh] w-[min(94vw,52rem)] overflow-auto border border-navy-900 bg-paper p-0 text-ink shadow-[6px_6px_0_0_#f0af17] backdrop:bg-navy-950/70 sm:shadow-[10px_10px_0_0_#f0af17]"
    >
      <button type="button" onClick={() => ref.current?.close()} aria-label="Close newsletter pop-up"
        className="absolute right-3 top-3 z-20 grid size-11 place-items-center border border-navy-900 bg-paper text-navy-900 hover:bg-gold-500">
        <X aria-hidden className="size-5" />
      </button>

      <div className="grid md:grid-cols-5">
        <div className="relative overflow-hidden bg-navy-900 p-6 pr-16 text-white md:col-span-2 md:p-8">
          <svg aria-hidden viewBox="0 0 200 300" fill="none" className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" preserveAspectRatio="xMidYMid slice">
            <path d="M0 230H70l30-30H200" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <path d="M0 270H110l24-24H200" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
            <circle cx="100" cy="200" r="6" stroke="#f0af17" strokeWidth="2" />
          </svg>
          <Mail aria-hidden className="size-7 text-gold-500" />
          <p className="text-eyebrow mt-5 text-gold-400">Newsletter</p>
          <p className="text-h2 mt-3 uppercase leading-[0.95]">The Opportunity Drop</p>
          <p className="mt-2 text-sm text-navy-100">by CDMIT</p>

          <div aria-hidden className="relative mt-8 hidden h-44 md:block">
            {chips.map((c) => (
              <span key={c.t} className={`hero-float absolute border border-white/30 bg-white/10 px-3 py-1.5 text-xs backdrop-blur-sm ${c.cls}`}
                style={{ "--d": c.d } as React.CSSProperties}>{c.t}</span>
            ))}
            <span className="absolute bottom-8 left-1/3 size-4 rounded-full border-2 border-gold-500 motion-safe:animate-ping" />
          </div>
          <ul aria-hidden className="mt-5 flex flex-wrap gap-2 md:hidden">
            {["Careers", "Scholarships", "AI", "Software"].map((t) => (
              <li key={t} className="border border-white/30 bg-white/10 px-2.5 py-1 text-xs">{t}</li>
            ))}
          </ul>
        </div>

        <div className="p-6 pt-8 md:col-span-3 md:p-8">
          <h2 id="nl-title" className="text-[1.5rem] font-semibold leading-tight tracking-tight sm:text-[1.75rem]">
            Discover Tech Opportunities That Could Change Your Life — With CDMIT.
          </h2>
          <p className="mb-6 mt-3 text-ink-muted">
            Stay informed about technology opportunities, career development, scholarships, learning programmes and
            emerging technologies that could help you move forward.
          </p>
          <NewsletterForm variant="popup" onSuccess={() => write(SUBSCRIBED_KEY, String(Date.now()))} />
        </div>
      </div>
    </dialog>
  );
}

/** Opens after about 25–35 seconds, or at roughly 60% scroll. Closing it snoozes it for 10 days. */
export function NewsletterPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (quietRoutes.some((r) => pathname === r || pathname.startsWith(`${r}/`))) return;
    if (shouldStayQuiet()) return;

    let touchedForm = false;
    const start = Date.now();
    const markTouched = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("form")) touchedForm = true;
    };
    document.addEventListener("focusin", markTouched);
    document.addEventListener("input", markTouched);

    const stop = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", markTouched);
      document.removeEventListener("input", markTouched);
    };
    const tryOpen = () => {
      stop();
      if (touchedForm) return; // never interrupt someone filling in a form
      setOpen(true);
    };
    const onScroll = () => {
      if (Date.now() - start < MIN_SCROLL_DWELL_MS) return;
      const el = document.documentElement;
      if ((window.scrollY + window.innerHeight) / el.scrollHeight >= 0.6) tryOpen();
    };
    const timer = window.setTimeout(tryOpen, 25_000 + Math.random() * 10_000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return stop;
  }, [pathname]);

  if (!open) return null;
  return (
    <Dialog
      onClosed={() => {
        write(DISMISSED_KEY, String(Date.now() + SNOOZE_MS));
        setOpen(false);
      }}
    />
  );
}
