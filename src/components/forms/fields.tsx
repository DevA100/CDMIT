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

export function FieldWrap({ label, name, id, error, hint, required, children }: FieldProps & { children: React.ReactNode }) {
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
    <FieldWrap {...f}>
      <input id={i} name={f.name} data-field={f.name} type={type} required={f.required} autoComplete={autoComplete}
        defaultValue={defaultValue} className={cn(control, "h-11")} {...aria(i, f.error, f.hint)} />
    </FieldWrap>
  );
}

export function TextAreaField({ rows = 5, defaultValue, ...f }: FieldProps & { rows?: number; defaultValue?: string }) {
  const i = f.id ?? f.name;
  return (
    <FieldWrap {...f}>
      <textarea id={i} name={f.name} data-field={f.name} rows={rows} required={f.required} defaultValue={defaultValue}
        className={cn(control, "py-2")} {...aria(i, f.error, f.hint)} />
    </FieldWrap>
  );
}

export function SelectField({ options, defaultValue, ...f }: FieldProps & { options: { value: string; label: string }[]; defaultValue?: string }) {
  const i = f.id ?? f.name;
  return (
    <FieldWrap {...f}>
      <select id={i} name={f.name} data-field={f.name} required={f.required} defaultValue={defaultValue ?? ""}
        className={cn(control, "h-11")} {...aria(i, f.error, f.hint)}>
        <option value="" disabled>Select</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </FieldWrap>
  );
}

export function CheckField({ name, id, label, error }: { name: string; id?: string; label: React.ReactNode; error?: string }) {
  const i = id ?? name;
  return (
    <div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" id={i} name={name} data-field={name} className="mt-1 size-5 shrink-0 accent-navy-900" {...aria(i, error)} />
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

/** Pill-style single choice (radio group). Easier to see and tap than a dropdown for a few options. */
export function RadioPills({ legend, name, options, error, required }: {
  legend: string; name: string; options: string[]; error?: string; required?: boolean;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-sm font-medium">
        {legend}
        {required && <span aria-hidden> *</span>}
      </legend>
      <ul className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <li key={o}>
            <label className="cursor-pointer">
              <input type="radio" name={name} value={o} data-field={i === 0 ? name : undefined} className="peer sr-only" />
              <span className="block border border-ink/40 bg-white px-4 py-2.5 text-sm transition-colors hover:border-navy-900 peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                {o}
              </span>
            </label>
          </li>
        ))}
      </ul>
      {error && <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </fieldset>
  );
}
