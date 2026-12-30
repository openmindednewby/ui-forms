import React from 'react';

import { headerSelectStyle } from './StepHeader';
import { usePickerColors } from '../hooks/usePickerColors';
import { yearOptions } from '../utils/yearOptions';

import type { DateBounds } from '../types';

export interface YearSelectProps {
  year: number;
  bounds: DateBounds;
  label: string;
  hint: string;
  testID: string;
  onPick: (year: number) => void;
}

/** The year menu of a picker header, limited to the years of the bounds. */
export function YearSelect({ year, bounds, label, hint, testID, onPick }: YearSelectProps): React.ReactElement {
  const colors = usePickerColors();
  return (
    <select aria-label={label} data-testid={testID} style={headerSelectStyle(colors.text)} title={hint} value={year} onChange={(event) => onPick(Number(event.target.value))}>
      {yearOptions(year, bounds).map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
