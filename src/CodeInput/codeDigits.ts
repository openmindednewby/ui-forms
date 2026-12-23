const DIGIT = /\d/g;
const TYPED_OVER_LENGTH = 2;

/** The next digits and the box to focus after one change. */
export interface CodeEntry {
  digits: string[];
  focusIndex: number;
}

/** Keeps only the digits of a typed, pasted or autofilled text. */
export function digitsOf(text: string): string {
  return (text.match(DIGIT) ?? []).join('');
}

function enteredDigits(previous: string, text: string): string {
  const digits = digitsOf(text);
  if (previous === '' || digits.length !== TYPED_OVER_LENGTH) return digits;
  if (digits.startsWith(previous)) return digits.slice(1);
  if (digits.endsWith(previous)) return digits.slice(0, 1);
  return digits;
}

/**
 * Applies a change of box `index` to the code; returns null when nothing changes.
 * @returns the next digits and box to focus, or null for an ignored key
 */
export function applyEntry(digits: readonly string[], index: number, text: string): CodeEntry | null {
  const previous = digits[index] ?? '';
  const entry = enteredDigits(previous, text);
  if (entry === previous) return null;
  const next = [...digits];
  if (entry === '') {
    next[index] = '';
    return { digits: next, focusIndex: index };
  }
  const start = entry.length >= digits.length ? 0 : index;
  const chars = entry.slice(0, digits.length - start).split('');
  chars.forEach((char, offset) => {
    next[start + offset] = char;
  });
  return { digits: next, focusIndex: Math.min(start + chars.length, digits.length - 1) };
}

/** Backspace in an empty box clears the box before it; returns null when there is none. */
export function applyBackspace(digits: readonly string[], index: number): CodeEntry | null {
  if (index === 0 || digits[index] !== '') return null;
  const next = [...digits];
  next[index - 1] = '';
  return { digits: next, focusIndex: index - 1 };
}
