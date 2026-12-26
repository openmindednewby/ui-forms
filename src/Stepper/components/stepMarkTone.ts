import type { FeedbackTheme } from '@dloizides/ui-feedback';

import type { StepperProgressState } from '../stepperModel';

export interface StepMarkTone {
  fill: string;
  edge: string;
  ink: string;
}

const STRONG = '700';

export function resolveStepMarkTone(theme: FeedbackTheme, state: StepperProgressState, filled: boolean): StepMarkTone {
  const { surface, text, textSecondary } = theme.colors;
  if (filled) return { fill: text, edge: text, ink: surface };
  if (state === 'done') {
    const success = theme.semantic.success?.[STRONG] ?? text;
    return { fill: success, edge: success, ink: surface };
  }
  if (state === 'late') return { fill: surface, edge: lateInk(theme), ink: text };
  return { fill: surface, edge: textSecondary, ink: state === 'disabled' ? textSecondary : text };
}

export function resolveStepSignFill(theme: FeedbackTheme, state: StepperProgressState): string {
  return state === 'late' ? lateInk(theme) : theme.colors.textSecondary;
}

function lateInk(theme: FeedbackTheme): string {
  return theme.semantic.error[STRONG] ?? theme.semantic.error['500'];
}
