import React, { useMemo } from 'react';

import { headerSelectStyle, StepHeader } from './StepHeader';
import { YearSelect } from './YearSelect';
import { useDatePickerConfig } from '../hooks/useDatePickerConfig';
import { usePickerColors } from '../hooks/usePickerColors';
import { monthNames } from '../utils/formatDate';
import { addMonths, daysInMonth, parseIso, toIso } from '../utils/isoDate';

import type { DateBounds } from '../types';

export interface MonthHeaderProps {
  focusedDay: string;
  bounds: DateBounds;
  testID: string;
  onMove: (iso: string) => void;
}

const FALLBACK = { year: 1970, month: 1, day: 1 };

/** Previous / next month plus month and year menus. */
export function MonthHeader({ focusedDay, bounds, testID, onMove }: MonthHeaderProps): React.ReactElement {
  const { labels, locale } = useDatePickerConfig();
  const colors = usePickerColors();
  const parts = parseIso(focusedDay) ?? FALLBACK;
  const names = useMemo(() => monthNames(locale), [locale]);
  const setMonthYear = (year: number, month: number): void => onMove(toIso({ year, month, day: Math.min(parts.day, daysInMonth(year, month)) }));

  return (
    <StepHeader hint={labels.monthHint} nextLabel={labels.nextMonth} previousLabel={labels.previousMonth} testID={testID} onStep={(direction) => onMove(addMonths(focusedDay, direction))}>
      <select aria-label={labels.month} data-testid={`${testID}-month`} style={headerSelectStyle(colors.text)} title={labels.monthHint} value={parts.month} onChange={(event) => setMonthYear(parts.year, Number(event.target.value))}>
        {names.map((name, index) => (
          <option key={name} value={index + 1}>
            {name}
          </option>
        ))}
      </select>
      <YearSelect bounds={bounds} hint={labels.monthHint} label={labels.year} testID={`${testID}-year`} year={parts.year} onPick={(year) => setMonthYear(year, parts.month)} />
    </StepHeader>
  );
}
