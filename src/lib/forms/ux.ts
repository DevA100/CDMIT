/** Scrolls an element to the middle of the screen, smoothly unless the visitor prefers reduced motion. */
export function scrollToCenter(el: Element | null | undefined) {
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
}
