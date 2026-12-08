import type { FeedbackTheme } from '@dloizides/ui-feedback';

export interface SegmentTone {
  fill: string;
  ink: string;
  bar: string;
}

const TRANSPARENT = 'transparent';

/** Segment colours from the theme: picked = soft primary tint with a primary underline, else the plain surface. */
export function segmentTone(theme: FeedbackTheme, selected: boolean): SegmentTone {
  if (!selected) return { fill: theme.colors.surface, ink: theme.colors.text, bar: TRANSPARENT };
  return {
    fill: theme.palette.primary['50'] ?? theme.colors.surfaceElevated,
    ink: theme.colors.text,
    bar: theme.palette.primary['400'] ?? theme.palette.primary['500'],
  };
}
