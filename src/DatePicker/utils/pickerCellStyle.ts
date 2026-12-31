import type { CSSProperties } from 'react';

import type { PickerColors } from '../hooks/usePickerColors';

const RING = 2;
const FONT = 14;
const BOLD = 700;
const REGULAR = 400;

export interface PickerCellState {
  isChosen: boolean;
  isToday: boolean;
  enabled: boolean;
}

/** The colours and text of a day or month button: chosen filled, today ringed, blocked struck through. */
export function pickerCellStyle(colors: PickerColors, { isChosen, isToday, enabled }: PickerCellState): CSSProperties {
  const openColor = enabled ? colors.text : colors.textSecondary;
  return {
    padding: 0,
    boxSizing: 'border-box',
    border: `${RING}px solid ${isToday ? colors.brand : 'transparent'}`,
    background: isChosen ? colors.brand : 'transparent',
    color: isChosen ? colors.onBrand : openColor,
    textDecoration: enabled ? 'none' : 'line-through',
    fontFamily: 'inherit',
    fontSize: FONT,
    fontWeight: isChosen || isToday ? BOLD : REGULAR,
    cursor: enabled ? 'pointer' : 'default',
  };
}
