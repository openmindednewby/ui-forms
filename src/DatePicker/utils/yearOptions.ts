import { parseIso } from './isoDate';

import type { DateBounds } from '../types';

const YEARS_BACK = 100;
const YEARS_AHEAD = 20;
const YEAR_LENGTH = 4;

function boundYear(bound: string | undefined): number | undefined {
  return parseIso(`${(bound ?? '').slice(0, YEAR_LENGTH)}-01-01`)?.year;
}

/** The years a picker offers: from bound to bound, else 100 back and 20 ahead of the current one. */
export function yearOptions(current: number, bounds: DateBounds): number[] {
  const first = Math.min(current, boundYear(bounds.min) ?? current - YEARS_BACK);
  const last = Math.max(current, boundYear(bounds.max) ?? current + YEARS_AHEAD);
  return Array.from({ length: last - first + 1 }, (_unused, index) => first + index);
}
