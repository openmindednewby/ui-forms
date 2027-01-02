/** Chip size. `default` = 44 px pill; `compact` = 23 px token pill (`CHIP_SIZE`) in a 44 px hit box; `dense` = `compact` with no row gap; `fit` = the token pill that is its own box, kept at the 24 px minimum target (wide screens); `tap` = 44 px pill with a 13 px label. */
export type ChipSize = 'default' | 'compact' | 'dense' | 'fit' | 'tap';

/** True when the size draws the 23 px pill inside a 44 px hit box. */
export function isCompactSize(size: ChipSize): boolean {
  return size === 'compact' || size === 'dense';
}

/** True when the pressable box is the visible pill, so its fill sits on the box itself. */
export function isFitSize(size: ChipSize): boolean {
  return size === 'fit' || size === 'tap';
}
