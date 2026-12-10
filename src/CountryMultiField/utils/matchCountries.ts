import type { ControlOption } from '../../controls/controlTypes';

const CODE_LENGTH = 2;

const fold = (text: string): string => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** The options whose name holds the query, or whose code starts with a query of at most two letters; all of them for a blank query. */
export function matchCountries(options: readonly ControlOption[], query: string): readonly ControlOption[] {
  const wanted = fold(query.trim());
  if (wanted === '') return options;
  const byCode = wanted.length <= CODE_LENGTH;
  return options.filter((option) => fold(option.label).includes(wanted) || (byCode && option.value.toLowerCase().startsWith(wanted)));
}

/** The values with `value` added when absent and dropped when present. */
export function toggleValue(values: readonly string[], value: string): string[] {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
}
