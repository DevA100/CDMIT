import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";

export interface Country {
  iso: CountryCode;
  name: string;
  /** Calling code without the plus, for example "234". */
  dial: string;
}

function regionName(iso: string) {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(iso) ?? iso;
  } catch {
    return iso;
  }
}

/** Every country libphonenumber supports, alphabetical by English name. */
export const countries: Country[] = getCountries()
  .map((iso) => ({ iso, name: regionName(iso), dial: getCountryCallingCode(iso) }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const DEFAULT_DIAL_COUNTRY: CountryCode = "NG";

export const countryByIso = (iso: string) => countries.find((c) => c.iso === iso);

/**
 * Builds the single international phone value that is submitted, for example "+234 704 395 5397".
 * Local formats such as 0704… are normalised using the selected country.
 */
export function composePhone(iso: CountryCode, raw: string): string {
  if (!/\d/.test(raw)) return "";
  const parsed = parsePhoneNumberFromString(raw, iso);
  if (parsed) return parsed.formatInternational();
  return `+${getCountryCallingCode(iso)} ${raw.replace(/\D/g, "")}`;
}

/** If the visitor pastes or autofills a full international number, find which country it belongs to. */
export function detectInternational(raw: string): { iso: CountryCode; national: string } | null {
  if (!raw.trim().startsWith("+")) return null;
  const parsed = parsePhoneNumberFromString(raw);
  return parsed?.country ? { iso: parsed.country, national: parsed.nationalNumber } : null;
}
