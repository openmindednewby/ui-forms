import { fireEvent, render, screen } from '@testing-library/react';

import { ChoiceChips } from './ChoiceChips';

const OPTIONS = [
  { value: 'strict', label: 'Strict' },
  { value: 'balanced', label: 'Balanced' },
  { value: 'broad', label: 'Broad' },
];

describe('ChoiceChips', () => {
  it('when a chip is pressed, calls onChange with its value', () => {
    const onChange = jest.fn();
    render(<ChoiceChips label="Matching" optionAccessibilityHint="Picks this preset" options={OPTIONS} testID="cc" value="strict" onChange={onChange} />);

    fireEvent.click(screen.getByTestId('cc-broad'));

    expect(onChange).toHaveBeenCalledWith('broad');
  });

  it('with a value, marks only that chip as the checked radio', () => {
    render(<ChoiceChips label="Matching" optionAccessibilityHint="Picks this preset" options={OPTIONS} testID="cc-state" value="balanced" onChange={jest.fn()} />);

    const checked = OPTIONS.map((option) => screen.getByTestId(`cc-state-${option.value}`).getAttribute('aria-checked'));

    expect(checked).toEqual(['false', 'true', 'false']);
  });

  it('on ArrowRight, moves the pick to the next chip', () => {
    const onChange = jest.fn();
    render(<ChoiceChips label="Matching" optionAccessibilityHint="Picks this preset" options={OPTIONS} testID="cc-keys" value="strict" onChange={onChange} />);

    fireEvent.keyDown(screen.getByTestId('cc-keys-strict'), { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalledWith('balanced');
  });
});
