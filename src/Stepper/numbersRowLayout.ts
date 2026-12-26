import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

export const NUMBERS_ROW_GAP = 4;
export const NUMBERS_ROW_PADDING = 6;

export function offsetCentringNumber(index: number, viewportWidth: number): number {
  const start = NUMBERS_ROW_PADDING + index * (MIN_TOUCH_TARGET_PX + NUMBERS_ROW_GAP);
  return Math.max(0, start + MIN_TOUCH_TARGET_PX / 2 - viewportWidth / 2);
}
