import { fireEvent, render, screen } from '@testing-library/react';

import { SegmentedChoice } from './SegmentedChoice';

const OPTIONS = [
  { value: 'real', label: 'Real check' },
  { value: 'test', label: 'Test (mock)' },
];

describe('SegmentedChoice', () => {
  it('when the other segment is pressed, calls onChange with its value', () => {
    const onChange = jest.fn();
    render(<SegmentedChoice label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc" value="real" onChange={onChange} />);

    fireEvent.click(screen.getByTestId('sc-test'));

    expect(onChange).toHaveBeenCalledWith('test');
  });

  it('with a value, ticks and checks only that segment', () => {
    render(<SegmentedChoice label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc-state" value="real" onChange={jest.fn()} />);

    const picked = screen.getByTestId('sc-state-real');

    expect(picked.getAttribute('aria-checked')).toBe('true');
    expect(picked.textContent).toBe('✓ Real check');
    expect(screen.getByTestId('sc-state-test').getAttribute('aria-checked')).toBe('false');
  });

  it('on ArrowRight from the picked segment, picks the next one', () => {
    const onChange = jest.fn();
    render(<SegmentedChoice label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc-keys" value="real" onChange={onChange} />);

    fireEvent.keyDown(screen.getByTestId('sc-keys-real'), { key: 'ArrowRight' });

    expect(onChange).toHaveBeenCalledWith('test');
  });

  it('when disabled, ignores a press', () => {
    const onChange = jest.fn();
    render(<SegmentedChoice disabled label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc-off" value="real" onChange={onChange} />);

    fireEvent.click(screen.getByTestId('sc-off-test'));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('with any value, each segment keeps at least the 44 px touch floor', () => {
    render(<SegmentedChoice label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc-size" value="real" onChange={jest.fn()} />);

    const minHeight = getComputedStyle(screen.getByTestId('sc-size-test')).minHeight;

    expect(parseFloat(minHeight)).toBeGreaterThanOrEqual(44);
  });
});
