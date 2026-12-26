import { render, screen } from '@testing-library/react';

import { StepperRail } from './StepperRail';
import { ALL_STATES, pressKeyAsBrowser, sameStepInEveryState, sampleSteps } from './stepperTestSteps';

const SMALLEST_TARGET = 44;
const LONG_LABEL = 'A long step name that cannot fit on one line of a narrow list';

describe('StepperRail', () => {
  it('with several steps, gives every step a target at least 44 px high', () => {
    const steps = sampleSteps;

    render(<StepperRail current="one" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="rail" />);

    const heights = screen.getAllByRole('button').map((item) => parseFloat(getComputedStyle(item).minHeight));
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(SMALLEST_TARGET);
  });

  it('with the same step in every state, shows each state differently without colour', () => {
    const steps = sameStepInEveryState;

    render(<StepperRail current="none" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="rail" />);

    const shown = screen.getAllByRole('button').map((item) => item.textContent);
    expect(new Set(shown).size).toBe(ALL_STATES.length);
  });

  it('with a done step, names its number, label and state', () => {
    const steps = sampleSteps;

    render(<StepperRail current="two" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="rail" />);

    expect(screen.getByTestId('rail-one').getAttribute('aria-label')).toBe('1. First, Finished');
  });

  it('with a current step, marks only that step as current', () => {
    const current = 'two';

    render(<StepperRail current={current} onStep={jest.fn()} stepHint="Opens this step" steps={sampleSteps} testID="rail" />);

    const marked = screen.getAllByRole('button').map((item) => item.getAttribute('aria-current'));
    expect(marked).toEqual([null, 'step', null]);
  });

  it.each(['Enter', ' '])('when "%s" is pressed on a step, reports its key once', (key) => {
    const onStep = jest.fn();
    render(<StepperRail current="one" onStep={onStep} stepHint="Opens this step" steps={sampleSteps} testID="rail" />);

    pressKeyAsBrowser(screen.getByTestId('rail-two'), key);

    expect(onStep.mock.calls).toEqual([['two']]);
  });

  it('when a disabled step is pressed, reports nothing', () => {
    const onStep = jest.fn();
    render(<StepperRail current="one" onStep={onStep} stepHint="Opens this step" steps={sampleSteps} testID="rail" />);

    screen.getByTestId('rail-three').click();

    expect(onStep).not.toHaveBeenCalled();
  });

  it('with a long label, lets it shrink and wrap inside the row', () => {
    const steps = [{ key: 'long', label: LONG_LABEL, number: 1, state: 'todo' as const, stateLabel: 'Open' }];

    render(<StepperRail current="long" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="rail" />);

    const label = getComputedStyle(screen.getByText(LONG_LABEL));
    expect([label.minWidth, label.flexShrink, label.whiteSpace]).toEqual(['0px', '1', 'pre-wrap']);
  });
});
