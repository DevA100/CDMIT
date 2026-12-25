import { cn } from "@/lib/utils";

const control =
  "w-full rounded-control border border-ink/40 bg-white px-3 text-base text-ink placeholder:text-ink-muted/70 aria-[invalid=true]:border-red-700";

interface FieldProps {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

function Wrap({ label, name, error, hint, required, children }: FieldProps & { children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
        {required && <span aria-hidden> *</span>}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${name}-error`} role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const aria = (name: string, error?: string, hint?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined,
});

export function TextField({
  type = "text",
  autoComplete,
  defaultValue,
  ...f
}: FieldProps & { type?: string; autoComplete?: string; defaultValue?: string }) {
  return (
    <Wrap {...f}>
      <input id={f.name} name={f.name} type={type} required={f.required} autoComplete={autoComplete}
        defaultValue={defaultValue} className={cn(control, "h-11")} {...aria(f.name, f.error, f.hint)} />
    </Wrap>
  );
}

export function TextAreaField({ rows = 5, defaultValue, ...f }: FieldProps & { rows?: number; defaultValue?: string }) {
  return (
    <Wrap {...f}>
      <textarea id={f.name} name={f.name} rows={rows} required={f.required} defaultValue={defaultValue}
        className={cn(control, "py-2")} {...aria(f.name, f.error, f.hint)} />
    </Wrap>
  );
}

export function SelectField({
  options,
  defaultValue,
  ...f
}: FieldProps & { options: { value: string; label: string }[]; defaultValue?: string }) {
  return (
    <Wrap {...f}>
      <select id={f.name} name={f.name} required={f.required} defaultValue={defaultValue ?? ""}
        className={cn(control, "h-11")} {...aria(f.name, f.error, f.hint)}>
        <option value="" disabled>Select</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </Wrap>
  );
}

export function CheckField({ name, label, error }: { name: string; label: React.ReactNode; error?: string }) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" id={name} name={name} className="mt-1 size-5 shrink-0 accent-navy-900"
          {...aria(name, error)} />
        <span>{label}</span>
      </label>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">{error}</p>
      )}
    </div>
  );
}

/** Hidden from people, visible to bots. Filled value is silently discarded server-side. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px]">
      <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
