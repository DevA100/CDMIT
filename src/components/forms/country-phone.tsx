"use client";

import { useId, useMemo, useState } from "react";
import type { CountryCode } from "libphonenumber-js";
import { composePhone, countries, countryByIso, DEFAULT_DIAL_COUNTRY, detectInternational } from "@/lib/forms/countries";
import { Combobox, type ComboOption } from "./combobox";
import { FieldWrap } from "./fields";

const countryOptions: ComboOption[] = countries.map((c) => ({ value: c.iso, label: c.name, keywords: c.iso }));
const dialOptions: ComboOption[] = countries.map((c) => ({
  value: c.iso,
  label: c.name,
  display: `+${c.dial}`,
  keywords: `${c.dial} +${c.dial} ${c.iso}`,
}));

/** Searchable country list. Submits the country name as a hidden `country` value. */
export function CountryField({ error, onSelect, label = "Country", name = "country" }: {
  error?: string;
  onSelect?: (iso: CountryCode) => void;
  label?: string;
  name?: string;
}) {
  const id = useId().replace(/:/g, "");
  const [iso, setIso] = useState<string | undefined>();
  const hint = undefined;
  return (
    <FieldWrap label={label} name={name} id={id} error={error} hint={hint} required>
      <Combobox
        id={id}
        options={countryOptions}
        value={iso}
        listLabel="Countries"
        placeholder="Search for your country"
        dataField={name}
        invalid={!!error}
        describedBy={error ? `${id}-error` : undefined}
        onChange={(v) => { setIso(v); onSelect?.(v as CountryCode); }}
      />
      <input type="hidden" name={name} value={iso ? countryByIso(iso)?.name ?? "" : ""} />
    </FieldWrap>
  );
}

/**
 * Country-code selector plus number input. Submits ONE international value in the `phone` field,
 * for example "+234 704 395 5397", so the spreadsheet column is unchanged.
 */
export function PhoneField({ error, suggestedIso, label = "Phone or WhatsApp" }: {
  error?: string;
  /** The country the visitor chose elsewhere in the form; the code follows it until they pick one themselves. */
  suggestedIso?: CountryCode;
  label?: string;
}) {
  const id = useId().replace(/:/g, "");
  const [manual, setManual] = useState<CountryCode | null>(null);
  const [number, setNumber] = useState("");
  const iso = manual ?? suggestedIso ?? DEFAULT_DIAL_COUNTRY;
  const value = useMemo(() => composePhone(iso, number), [iso, number]);

  function onNumber(raw: string) {
    const intl = detectInternational(raw); // pasted or autofilled "+44 20…"
    if (intl) {
      setManual(intl.iso);
      setNumber(intl.national);
    } else {
      setNumber(raw);
    }
  }

  return (
    <FieldWrap label={label} name="phone" id={`${id}-number`} error={error} required>
      <div className="flex gap-2">
        <Combobox
          id={`${id}-code`}
          className="w-28 shrink-0"
          options={dialOptions}
          value={iso}
          onChange={(v) => setManual(v as CountryCode)}
          listLabel="Country calling codes"
          ariaLabel="Country calling code"
          popoverClassName="w-72"
          inputClassName="pr-7 text-sm"
        />
        <input
          id={`${id}-number`}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          data-field="phone"
          value={number}
          onChange={(e) => onNumber(e.target.value)}
          aria-label="Phone number without country code"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-number-error` : undefined}
          className="h-11 min-w-0 flex-1 rounded-control border border-ink/40 bg-white px-3 text-base text-ink aria-[invalid=true]:border-red-700"
        />
      </div>
      <input type="hidden" name="phone" value={value} />
    </FieldWrap>
  );
}
