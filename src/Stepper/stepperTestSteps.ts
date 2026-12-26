import { act } from '@testing-library/react';

import type { StepperProgressState, StepperProgressStep } from './stepperModel';

const MANY = 12;

export const ALL_STATES: readonly StepperProgressState[] = ['done', 'todo', 'skipped', 'disabled', 'late'];

export const sampleSteps: readonly StepperProgressStep[] = [
  { key: 'one', label: 'First', number: 1, state: 'done', stateLabel: 'Finished' },
  { key: 'two', label: 'Second', number: 2, state: 'todo', stateLabel: 'Open' },
  { key: 'three', label: 'Third', number: 3, state: 'disabled', stateLabel: 'Not available' },
];

export const sameStepInEveryState: readonly StepperProgressStep[] = ALL_STATES.map((state) => ({
  key: state,
  label: 'Same',
  number: 1,
  state,
  stateLabel: state,
}));

export const manySteps: readonly StepperProgressStep[] = Array.from({ length: MANY }, (_, index) => ({
  key: `s${String(index + 1)}`,
  label: `Step ${String(index + 1)}`,
  number: index + 1,
  state: 'todo',
  stateLabel: 'Open',
}));

export function pressKeyAsBrowser(target: HTMLElement, key: string): void {
  const init = { key, bubbles: true, cancelable: true };
  act(() => {
    const keepsDefault = target.dispatchEvent(new KeyboardEvent('keydown', init));
    target.dispatchEvent(new KeyboardEvent('keyup', init));
    if (keepsDefault && target.tagName === 'BUTTON') target.click();
  });
}
