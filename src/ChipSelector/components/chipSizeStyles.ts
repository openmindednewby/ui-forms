import { StyleSheet } from 'react-native';

import { CHIP_SIZE, chipPaddingVertical } from '@dloizides/design-tokens';

const MIN_TARGET_PX = 44;
const COMPACT_PAD_V = chipPaddingVertical(true);
const COMPACT_PAD_H = CHIP_SIZE.paddingHorizontal;
const COMPACT_FONT_SIZE = CHIP_SIZE.fontSize;
const COMPACT_LINE_HEIGHT = CHIP_SIZE.lineHeight;
const CHIP_BORDER = CHIP_SIZE.borderWidth;
const WIDE_MIN_TARGET_PX = 24;
const TAP_PAD_H = 12;
const TAP_FONT_SIZE = 13;
const TAP_LINE_HEIGHT = 17;
const PILL_RADIUS = CHIP_SIZE.radius;

/** Compact size: the 23 px token pill (`CHIP_SIZE`) drawn inside a transparent hit box of at least 44x44 (web and native). */
export const chipSizeStyles = StyleSheet.create({
  compactHitBox: {
    minHeight: MIN_TARGET_PX,
    minWidth: MIN_TARGET_PX,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactVisual: {
    paddingVertical: COMPACT_PAD_V,
    paddingHorizontal: COMPACT_PAD_H,
    minHeight: 0,
    minWidth: 0,
    borderWidth: CHIP_BORDER,
  },
  fitBox: { minHeight: WIDE_MIN_TARGET_PX, minWidth: WIDE_MIN_TARGET_PX, borderRadius: PILL_RADIUS, overflow: 'hidden' },
  tapBox: { minHeight: MIN_TARGET_PX, minWidth: MIN_TARGET_PX, borderRadius: PILL_RADIUS, overflow: 'hidden' },
  pillVisual: { borderRadius: PILL_RADIUS },
  tapVisual: { paddingHorizontal: TAP_PAD_H, borderRadius: PILL_RADIUS, borderWidth: CHIP_BORDER },
  tapText: { fontSize: TAP_FONT_SIZE, fontWeight: '600', lineHeight: TAP_LINE_HEIGHT },
  compactText: {
    fontSize: COMPACT_FONT_SIZE,
    fontWeight: '600',
    lineHeight: COMPACT_LINE_HEIGHT,
  },
});
