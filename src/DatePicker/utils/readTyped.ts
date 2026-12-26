import { isWithinBounds } from './isoDate';

import type { DateBounds } from '../types';

export interface ReadDate {
  /** The value to pass on, `''` for empty text; null when the text is refused. */
  iso: string | null;
  /** Why the text is refused. */
  message?: string;
  /** True for a complete date, also when it is out of bounds. */
  complete: boolean;
}

export interface ReadRules {
  parse: (text: string) => string | null;
  bounds: DateBounds;
  invalidDate: string;
  outOfRange: string;
}

/** The one rule for what typed date text means under the bounds of this moment. */
export function readTyped(text: string, { parse, bounds, invalidDate, outOfRange }: ReadRules): ReadDate {
  if (text.trim() === '') return { iso: '', complete: false };
  const iso = parse(text.trim());
  if (iso === null) return { iso, message: invalidDate, complete: false };
  if (!isWithinBounds(iso, bounds.min, bounds.max)) return { iso: null, message: outOfRange, complete: true };
  return { iso, complete: true };
}
