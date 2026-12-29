"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

export function SuccessTick({ className = "size-16" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 52 52" fill="none" className={className}>
      <circle className="check-circle" cx="26" cy="26" r="24" stroke="#071d5c" strokeWidth="3" />
      <path className="check-mark" d="M14 27l8 8 16-17" stroke="#f0af17" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Centred confirmation pop-up, so the result is visible wherever the visitor is on the page. */
export function SuccessDialog({ message, onClose }: { message: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="submitted-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      className="nl-dialog fixed inset-0 m-auto h-fit w-[min(92vw,28rem)] border border-navy-900 bg-paper p-8 text-center text-ink shadow-[6px_6px_0_0_#f0af17] backdrop:bg-navy-950/70 sm:shadow-[10px_10px_0_0_#f0af17]"
    >
      <SuccessTick className="mx-auto size-20" />
      <h2 id="submitted-title" className="text-h2 mt-6">Submission received</h2>
      <p className="mt-3 text-ink-muted">{message}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button asChild size="lg"><Link href="/">Back to homepage</Link></Button>
        <Button variant="secondary" size="lg" type="button" onClick={() => ref.current?.close()}>Close</Button>
      </div>
    </dialog>
  );
}
