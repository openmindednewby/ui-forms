import type { FeedbackTheme } from '@dloizides/ui-feedback';

import { StepChipState } from './StepChipState';

export interface StepChipTone {
  fill: string;
  ink: string;
  border: string;
  badgeFill: string;
  badgeInk: string;
}

export type StepChipTones = Record<StepChipState, StepChipTone>;

const TRANSPARENT = 'transparent';

/** Default chip colours read from the theme: outlined to do, soft done, inverted current. */
export function themeStepChipTones(theme: FeedbackTheme): StepChipTones {
  const deep = theme.palette.primary['700'] ?? theme.palette.primary['500'];
  const soft = theme.palette.primary['50'] ?? theme.colors.surfaceElevated;
  return {
    [StepChipState.Todo]: { fill: theme.colors.surface, ink: deep, border: deep, badgeFill: soft, badgeInk: deep },
    [StepChipState.Done]: { fill: soft, ink: deep, border: TRANSPARENT, badgeFill: deep, badgeInk: theme.colors.surface },
    [StepChipState.Current]: {
      fill: theme.colors.text,
      ink: theme.colors.surface,
      border: theme.colors.text,
      badgeFill: theme.colors.surface,
      badgeInk: theme.colors.text,
    },
  };
}

/** The tone for one state, taking the caller's tones over the theme's. */
export function resolveStepChipTone(theme: FeedbackTheme, state: StepChipState, tones?: StepChipTones): StepChipTone {
  return (tones ?? themeStepChipTones(theme))[state];
}
