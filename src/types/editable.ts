/**
 * Any value that depends on information the academy has not yet supplied.
 * Placeholders are hidden or replaced with an enquiry prompt in the public UI,
 * so nothing is invented to fill a gap.
 */
export type Editable<T> =
  | { status: "supplied"; value: T }
  | { status: "placeholder"; note?: string };

export const supplied = <T,>(value: T): Editable<T> => ({
  status: "supplied",
  value,
});

export const placeholder = <T = never>(note?: string): Editable<T> => ({
  status: "placeholder",
  note,
});
