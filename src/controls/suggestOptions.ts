/**
 * `suggestOptions` — the ranked substring matcher behind `TypeaheadControl`, generalized from
 * aml-v2's `suggestCountries` and promoted verbatim out of `@dloizides/ui-tables`' private
 * `Filters/utils/suggest.ts`.
 *
 * Ranks: value exact (0) > value prefix (1) > label prefix (2) > label contains (3); ties broken
 * by `label.localeCompare`. Short queries return `[]` — nothing surfaces until `minChars` is typed;
 * an empty query allowed by `minChars` 0 lists every option, uncapped.
 */
import type { ControlOption } from './controlTypes';

const RANK_VALUE_EXACT = 0;
const RANK_VALUE_PREFIX = 1;
const RANK_LABEL_PREFIX = 2;
const RANK_LABEL_CONTAINS = 3;
const RANK_DETAIL_CONTAINS = 4;
const NO_MATCH = -1;

function rankOf(option: ControlOption, needle: string): number {
  const value = option.value.toLowerCase();
  const label = option.label.toLowerCase();
  if (value === needle) return RANK_VALUE_EXACT;
  if (value.startsWith(needle)) return RANK_VALUE_PREFIX;
  if (label.startsWith(needle)) return RANK_LABEL_PREFIX;
  if (label.includes(needle)) return RANK_LABEL_CONTAINS;
  if ((option.detail ?? '').toLowerCase().includes(needle)) return RANK_DETAIL_CONTAINS;
  return NO_MATCH;
}

/**
 * Rank + cap the options matching `query`. Returns `[]` until `query` (trimmed) is at least
 * `minChars` long, then the best `limit` matches; an empty allowed query returns every option.
 */
export function suggestOptions(
  options: readonly ControlOption[],
  query: string,
  minChars: number,
  limit: number,
): readonly ControlOption[] {
  const needle = query.trim().toLowerCase();
  if (needle.length < minChars) return [];

  const scored: Array<{ option: ControlOption; rank: number }> = [];
  for (const option of options) {
    const rank = rankOf(option, needle);
    if (rank !== NO_MATCH) scored.push({ option, rank });
  }
  scored.sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.option.label.localeCompare(b.option.label)));
  const cap = needle === '' ? scored.length : limit;
  return scored.slice(0, cap).map((entry) => entry.option);
}

/** True when `text` is non-empty yet matches no option's value or label exactly (case-insensitive). */
export function isUnmatched(options: readonly ControlOption[], text: string): boolean {
  const needle = text.trim().toLowerCase();
  if (needle === '') return false;
  return !options.some((o) => o.value.toLowerCase() === needle || o.label.toLowerCase() === needle);
}
