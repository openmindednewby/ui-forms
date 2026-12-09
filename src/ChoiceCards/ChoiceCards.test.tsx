import { fireEvent, render, screen } from '@testing-library/react';

import { ChoiceCards, choiceCardsGroupA11y, type ChoiceCardOption } from './ChoiceCards';

const OPTIONS: ReadonlyArray<ChoiceCardOption<'real' | 'test'>> = [
  { value: 'real', title: 'Real', line: 'Counts as a check.', accessibilityHint: 'Starts a real applicant' },
  { value: 'test', title: 'Test', line: 'Specimen files.', accessibilityHint: 'Starts a test applicant', cautionColor: 'rgb(180, 83, 9)' },
];

describe('ChoiceCards', () => {
  it('with a value, marks only that card as checked', () => {
    render(<ChoiceCards accessibilityLabel="Real or test" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const real = screen.getByTestId('kind-real');

    expect(real.getAttribute('aria-checked')).toBe('true');
    expect(screen.getByTestId('kind-test').getAttribute('aria-checked')).toBe('false');
  });

  it('on a press of another card, reports that card value', () => {
    const onChange = jest.fn();
    render(<ChoiceCards accessibilityLabel="Real or test" options={OPTIONS} testID="kind" value="real" onChange={onChange} />);

    fireEvent.click(screen.getByTestId('kind-test'));

    expect(onChange).toHaveBeenCalledWith('test');
  });

  it('with a caution colour, draws that card with a dashed edge', () => {
    render(<ChoiceCards accessibilityLabel="Real or test" options={OPTIONS} testID="kind" value="real" onChange={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('kind-test'));

    expect(style.borderTopStyle).toBe('dashed');
  });

  it('as a group, names itself a radio group for assistive tech', () => {
    render(<ChoiceCards accessibilityLabel="Real or test" options={OPTIONS} testID="kind" value="test" onChange={jest.fn()} />);

    const group = screen.getByTestId('kind');

    expect(group.getAttribute('role')).toBe('radiogroup');
  });
});

describe('choiceCardsGroupA11y', () => {
  it('with a hint, carries the hint beside the label', () => {
    const hint = 'Pick how the check runs';

    const props = choiceCardsGroupA11y('Real or test', hint);

    expect(props).toEqual({ accessibilityLabel: 'Real or test', accessibilityHint: hint, accessibilityRole: 'radiogroup' });
  });

  it('without a hint, leaves the hint unset', () => {
    const label = 'Real or test';

    const props = choiceCardsGroupA11y(label);

    expect(props).toEqual({ accessibilityLabel: label, accessibilityRole: 'radiogroup' });
  });
});
