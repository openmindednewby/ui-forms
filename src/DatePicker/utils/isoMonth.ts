import { addMonths, isWithinBounds, monthStart, parseIso } from './isoDate';

import type { DateBounds } from '../types';

export const MONTH_COLUMNS = 3;
const MONTHS_IN_YEAR = 12;
const MONTH_LENGTH = 'YYYY-MM'.length;

const MONTH_STEPS: Readonly<Record<string, number>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -MONTH_COLUMNS,
  ArrowDown: MONTH_COLUMNS,
  PageUp: -MONTHS_IN_YEAR,
  PageDown: MONTHS_IN_YEAR,
};

/** The `YYYY-MM` of a date or month. */
export function monthOf(iso: string): string {
  return iso.slice(0, MONTH_LENGTH);
}

export function addMonthSteps(month: string, steps: number): string {
  return monthOf(addMonths(monthStart(month), steps));
}

/** True for a complete `YYYY-MM` with a real month, a four-digit year and inside the bounds. */
export function isUsableMonth(month: string, { min, max }: DateBounds): boolean {
  return month.length === MONTH_LENGTH && parseIso(monthStart(month)) !== null && isWithinBounds(month, min, max);
}

/** The month a month grid key moves focus to, or `null` when the key is not a grid move. */
export function nextFocusMonth(month: string, key: string): string | null {
  const step = MONTH_STEPS[key];
  if (step !== undefined) return addMonthSteps(month, step);
  const column = (Number(month.slice(-2)) - 1) % MONTH_COLUMNS;
  if (key === 'Home') return addMonthSteps(month, -column);
  if (key === 'End') return addMonthSteps(month, MONTH_COLUMNS - 1 - column);
  return null;
}

/** The twelve months of a year in rows of three. */
export function quarterRows(year: string): string[][] {
  const january = `${year}-01`;
  return Array.from({ length: MONTHS_IN_YEAR / MONTH_COLUMNS }, (_unusedRow, row) =>
    Array.from({ length: MONTH_COLUMNS }, (_unusedColumn, column) => addMonthSteps(january, row * MONTH_COLUMNS + column)));
}
