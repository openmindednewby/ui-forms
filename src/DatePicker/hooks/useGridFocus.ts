import { useCallback, type KeyboardEvent } from 'react';

import { useDatePickerConfig } from './useDatePickerConfig';
import { useRovingFocus } from './useRovingFocus';
import { nextFocusDay } from '../utils/calendarKeys';

import type { DateBounds } from '../types';

export function dayDomId(testID: string, iso: string): string {
  return `${testID}-day-${iso}`;
}

export interface GridFocus {
  focusedDay: string;
  moveTo: (iso: string) => void;
  onDayKey: (event: KeyboardEvent<HTMLButtonElement>, iso: string) => void;
}

/** Roving focus for a WAI-ARIA date grid: focuses `initial` on mount, then follows key moves. */
export function useGridFocus(initial: string, bounds: DateBounds, testID: string, onPick: (iso: string) => void): GridFocus {
  const { firstDay } = useDatePickerConfig();
  const domIdOf = useCallback((iso: string) => dayDomId(testID, iso), [testID]);
  const nextOf = useCallback((iso: string, key: string, shiftKey: boolean) => nextFocusDay(iso, key, shiftKey, firstDay), [firstDay]);
  const { focused, moveTo, onKey } = useRovingFocus({ initial, bounds, domIdOf, nextOf, onPick });
  return { focusedDay: focused, moveTo, onDayKey: onKey };
}
