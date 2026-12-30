import type { ViewStyle } from 'react-native';

import { controlBorderOf } from '@dloizides/design-tokens';

import { buildChipColors } from '../ChipSelector/utils/chipColors';

import type { SegmentTone } from './segmentTone';
import type { FeedbackTheme } from '@dloizides/ui-feedback';

const RADIUS_PX = 8;
const BORDER_PX = 1;

/** Filled-look colours: the picked segment in the primary with a readable ink on it, else the plain surface; `bar` is the edge. */
export function filledSegmentTone(theme: FeedbackTheme, selected: boolean): SegmentTone {
  if (!selected) return { fill: theme.colors.surface, ink: theme.colors.text, bar: controlBorderOf(theme) };
  const { primary, onPrimary } = buildChipColors(theme.colors, theme.palette);
  return { fill: primary, ink: onPrimary, bar: primary };
}

/** The box of one filled-look segment: neighbours share one edge and only the outer corners are round. */
export function filledSegmentStyle(tone: SegmentTone, index: number, count: number): ViewStyle {
  const isFirst = index === 0;
  const isLast = index === count - 1;
  const startRadius = isFirst ? RADIUS_PX : 0;
  const endRadius = isLast ? RADIUS_PX : 0;
  return {
    backgroundColor: tone.fill,
    borderColor: tone.bar,
    borderTopWidth: BORDER_PX,
    borderBottomWidth: BORDER_PX,
    borderLeftWidth: BORDER_PX,
    borderRightWidth: isLast ? BORDER_PX : 0,
    borderTopLeftRadius: startRadius,
    borderBottomLeftRadius: startRadius,
    borderTopRightRadius: endRadius,
    borderBottomRightRadius: endRadius,
  };
}
