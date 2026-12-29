import { cn } from "@/lib/utils";

const control =
  "w-full rounded-control border border-ink/40 bg-white px-3 text-base text-ink placeholder:text-ink-muted/70 aria-[invalid=true]:border-red-700";

interface FieldProps {
  label: string;
  name: string;
  /** DOM id. Defaults to name; override when the same form appears twice on a page. */
  id?: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

function Wrap({ label, name, id, error, hint, required, children }: FieldProps & { children: React.ReactNode }) {
  const i = id ?? name;
  return (
    <div className="space-y-1.5">
      <label htmlFor={i} className="block text-sm font-medium">
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {hint && <p id={`${i}-hint`} className="text-sm text-ink-muted">{hint}</p>}
      {children}
      {error && <p id={`${i}-error`} role="alert" className="text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

const aria = (id: string, error?: string, hint?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
});

export function TextField({ type = "text", autoComplete, defaultValue, ...f }: FieldProps & { type?: string; autoComplete?: string; defaultValue?: string }) {
  const i = f.id ?? f.name;
  return (
    <Wrap {...f}>
      <input id={i} name={f.name} type={type} required={f.required} autoComplete={autoComplete}
        defaultValue={defaultValue} className={cn(control, "h-11")} {...aria(i, f.error, f.hint)} />
    </Wrap>
  );
}

export function TextAreaField({ rows = 5, defaultValue, ...f }: FieldProps & { rows?: number; defaultValue?: string }) {
  const i = f.id ?? f.name;
  return (
    <Wrap {...f}>
      <textarea id={i} name={f.name} rows={rows} required={f.required} defaultValue={defaultValue}
        className={cn(control, "py-2")} {...aria(i, f.error, f.hint)} />
    </Wrap>
  );
}

export function SelectField({ options, defaultValue, ...f }: FieldProps & { options: { value: string; label: string }[]; defaultValue?: string }) {
  const i = f.id ?? f.name;
  return (
    <Wrap {...f}>
      <select id={i} name={f.name} required={f.required} defaultValue={defaultValue ?? ""}
        className={cn(control, "h-11")} {...aria(i, f.error, f.hint)}>
        <option value="" disabled>Select</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </Wrap>
  );
}

export function CheckField({ name, id, label, error }: { name: string; id?: string; label: React.ReactNode; error?: string }) {
  const i = id ?? name;
  return (
    <div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" id={i} name={name} className="mt-1 size-5 shrink-0 accent-navy-900" {...aria(i, error)} />
        <span>{label}</span>
      </label>
      {error && <p id={`${i}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

/** Netlify honeypot. Hidden from people; bots fill it in. Must be named bot-field. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px]">
      <label>Do not fill this in if you are human<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
