import { fireEvent, render, screen } from '@testing-library/react';

import { CheckOption } from './CheckOption';

describe('CheckOption locked', () => {
  it('with bordered, checked and locked, draws the same edge colour as an enabled checked card', () => {
    const { rerender } = render(<CheckOption bordered checked accessibilityHint="Turns liveness on" label="Liveness" testID="co" onToggle={jest.fn()} />);
    const onEdge = getComputedStyle(screen.getByTestId('co-card')).borderTopColor;

    rerender(<CheckOption bordered checked locked accessibilityHint="Turns liveness on" label="Liveness" testID="co" onToggle={jest.fn()} />);

    expect(getComputedStyle(screen.getByTestId('co-card')).borderTopColor).toBe(onEdge);
  });

  it('with locked, keeps the row at full contrast', () => {
    render(<CheckOption checked locked accessibilityHint="Turns liveness on" label="Liveness" testID="co" onToggle={jest.fn()} />);

    const opacity = getComputedStyle(screen.getByTestId('co')).opacity;

    expect(opacity === '' || opacity === '1').toBe(true);
  });

  it('with locked, a press does not toggle the option', () => {
    const onToggle = jest.fn();
    render(<CheckOption checked locked accessibilityHint="Turns liveness on" label="Liveness" testID="co" onToggle={onToggle} />);

    fireEvent.click(screen.getByTestId('co'));

    expect(onToggle).not.toHaveBeenCalled();
  });

  it('with locked, reports the option as disabled to assistive tech', () => {
    render(<CheckOption checked locked accessibilityHint="Turns liveness on" label="Liveness" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(row.getAttribute('aria-disabled')).toBe('true');
  });
});
