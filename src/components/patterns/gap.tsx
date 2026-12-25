/** Block-level marker for content the academy has not yet supplied. */
export function Gap({ note }: { note?: string }) {
  return (
    <p className="border border-dashed border-ink/30 p-3 text-sm text-ink-muted">
      To be confirmed{note ? `: ${note}` : ""}
    </p>
  );
}
