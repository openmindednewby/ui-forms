import { act, render, screen } from '@testing-library/react';

import { StepperNumbers } from './StepperNumbers';
import { ALL_STATES, manySteps, pressKeyAsBrowser, sameStepInEveryState, sampleSteps } from './stepperTestSteps';

const SMALLEST_TARGET = 44;
const VIEWPORT_WIDTH = 200;
const LEFT_THAT_CENTRES_THE_TENTH_STEP = 398;
const LEFT_THAT_CENTRES_THE_SIXTH_STEP = 190;
const scroll = jest.fn();

class ImmediateResizeObserver {
  constructor(private readonly notify: (entries: { target: Element }[]) => void) {}

  observe(target: Element): void {
    this.notify([{ target }]);
  }

  unobserve(): void {}

  disconnect(): void {}
}

beforeAll(() => {
  Object.defineProperty(window, 'ResizeObserver', { configurable: true, value: ImmediateResizeObserver });
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, value: VIEWPORT_WIDTH });
  Object.defineProperty(HTMLElement.prototype, 'scroll', { configurable: true, value: scroll });
});

beforeEach(() => {
  jest.useFakeTimers();
  scroll.mockClear();
});

afterEach(() => {
  jest.useRealTimers();
});

function settleLayout(): void {
  act(() => {
    jest.runAllTimers();
  });
}

describe('StepperNumbers', () => {
  it('with several steps, gives every number a target at least 44 by 44 px that never shrinks', () => {
    const steps = sampleSteps;

    render(<StepperNumbers current="one" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="numbers" />);

    const boxes = screen.getAllByRole('button').map((item) => getComputedStyle(item));
    const sides = boxes.flatMap((box) => [parseFloat(box.width), parseFloat(box.height)]);
    expect(Math.min(...sides)).toBeGreaterThanOrEqual(SMALLEST_TARGET);
    expect(boxes.map((box) => box.flexShrink)).toEqual(['0', '0', '0']);
  });

  it('with the same step in every state, shows each state differently without colour', () => {
    const steps = sameStepInEveryState;

    render(<StepperNumbers current="none" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="numbers" />);

    const shown = screen.getAllByRole('button').map((item) => item.textContent);
    expect(new Set(shown).size).toBe(ALL_STATES.length);
  });

  it('with a done step, names its number, label and state', () => {
    const steps = sampleSteps;

    render(<StepperNumbers current="two" onStep={jest.fn()} stepHint="Opens this step" steps={steps} testID="numbers" />);

    expect(screen.getByTestId('numbers-one').getAttribute('aria-label')).toBe('1. First, Finished');
  });

  it('when first shown on a late step, scrolls that number to the middle of the row', () => {
    const current = 's10';

    render(<StepperNumbers current={current} onStep={jest.fn()} stepHint="Opens this step" steps={manySteps} testID="numbers" />);
    settleLayout();

    expect(scroll).toHaveBeenLastCalledWith(expect.objectContaining({ left: LEFT_THAT_CENTRES_THE_TENTH_STEP }));
  });

  it('when the current step changes, scrolls the new number to the middle of the row', () => {
    const props = { onStep: jest.fn(), stepHint: 'Opens this step', steps: manySteps, testID: 'numbers' };
    const { rerender } = render(<StepperNumbers {...props} current="s1" />);
    settleLayout();

    rerender(<StepperNumbers {...props} current="s6" />);

    expect(scroll).toHaveBeenLastCalledWith(expect.objectContaining({ left: LEFT_THAT_CENTRES_THE_SIXTH_STEP }));
  });

  it('when shown again with the same current step, leaves the row where the user scrolled it', () => {
    const props = { onStep: jest.fn(), stepHint: 'Opens this step', testID: 'numbers', current: 's6' };
    const { rerender } = render(<StepperNumbers {...props} steps={manySteps} />);
    settleLayout();
    scroll.mockClear();

    rerender(<StepperNumbers {...props} steps={[...manySteps]} />);

    expect(scroll).not.toHaveBeenCalled();
  });

  it.each(['Enter', ' '])('when "%s" is pressed on a number, reports its key once', (key) => {
    const onStep = jest.fn();
    render(<StepperNumbers current="one" onStep={onStep} stepHint="Opens this step" steps={sampleSteps} testID="numbers" />);

    pressKeyAsBrowser(screen.getByTestId('numbers-two'), key);

    expect(onStep.mock.calls).toEqual([['two']]);
  });
});
