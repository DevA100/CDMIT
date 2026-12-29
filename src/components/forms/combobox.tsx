"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface ComboOption {
  value: string;
  label: string;
  /** Text shown in the input when closed. Defaults to label. */
  display?: string;
  /** Extra text that also matches a search, such as a calling code. */
  keywords?: string;
}

interface Props {
  id: string;
  options: ComboOption[];
  value: string | undefined;
  onChange: (value: string) => void;
  placeholder?: string;
  listLabel: string;
  /** Accessible name when there is no visible <label> for this input. */
  ariaLabel?: string;
  dataField?: string;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
  inputClassName?: string;
  popoverClassName?: string;
}

/** Searchable select following the ARIA combobox pattern: type to filter, arrow keys, Enter, Escape. */
export function Combobox({
  id, options, value, onChange, placeholder, listLabel, ariaLabel, dataField, invalid, describedBy,
  className, inputClassName, popoverClassName,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const listId = `${uid}-list`;
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    const hits = options.filter((o) => `${o.label} ${o.keywords ?? ""}`.toLowerCase().includes(q));
    return [...hits].sort((a, b) => Number(b.label.toLowerCase().startsWith(q)) - Number(a.label.toLowerCase().startsWith(q)));
  }, [options, query]);
  const idx = Math.min(active, Math.max(filtered.length - 1, 0));

  useEffect(() => {
    if (open) document.getElementById(`${uid}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
  }, [open, idx, uid]);

  function openList() {
    setQuery("");
    setActive(Math.max(options.findIndex((o) => o.value === value), 0));
    setOpen(true);
  }
  function choose(o: ComboOption) {
    onChange(o.value);
    setOpen(false);
    setQuery("");
    input.current?.focus();
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      setActive((i) => (e.key === "ArrowDown" ? Math.min(i + 1, filtered.length - 1) : Math.max(i - 1, 0)));
    } else if (e.key === "Enter") {
      if (open) {
        e.preventDefault(); // never submit the form from inside the list
        if (filtered[idx]) choose(filtered[idx]);
      }
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    }
  }

  return (
    <div
      ref={wrap}
      className={cn("relative", className)}
      onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node | null)) setOpen(false); }}
    >
      <input
        ref={input}
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        aria-autocomplete="list"
        aria-activedescendant={open && filtered[idx] ? `${uid}-opt-${idx}` : undefined}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        data-field={dataField}
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        value={open ? query : selected?.display ?? selected?.label ?? ""}
        onClick={() => !open && openList()}
        onChange={(e) => { if (!open) setOpen(true); setQuery(e.target.value); setActive(0); }}
        onKeyDown={onKeyDown}
        className={cn(
          "h-11 w-full rounded-control border border-ink/40 bg-white pl-3 pr-9 text-base text-ink placeholder:text-ink-muted/70 aria-[invalid=true]:border-red-700",
          inputClassName,
        )}
      />
      <ChevronDown aria-hidden className={cn("pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted transition-transform", open && "rotate-180")} />
      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={listLabel}
          className={cn("absolute left-0 top-full z-30 mt-1 max-h-64 w-full overflow-auto border border-navy-900 bg-white shadow-lg", popoverClassName)}
        >
          {filtered.length === 0 && <li role="option" aria-selected={false} aria-disabled className="px-3 py-3 text-sm text-ink-muted">No matches</li>}
          {filtered.map((o, i) => (
            <li
              key={o.value}
              id={`${uid}-opt-${i}`}
              role="option"
              tabIndex={-1}
              aria-selected={o.value === value}
              onClick={() => choose(o)}
              onMouseMove={() => setActive(i)}
              className={cn("cursor-pointer px-3 py-2.5 text-sm", i === idx && "bg-navy-50", o.value === value && "font-semibold")}
            >
              {o.label}
              {o.keywords && o.display && <span className="ml-2 text-ink-muted">{o.display}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
