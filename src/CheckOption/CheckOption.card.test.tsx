import { render, screen } from '@testing-library/react';

import { CheckOption } from './CheckOption';

describe('CheckOption bordered', () => {
  it('with no bordered prop, renders no card around the row', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const card = screen.queryByTestId('co-card');

    expect(card).toBeNull();
  });

  it('with bordered, wraps the row in a 56 px card with a 10 px radius and 5 / 12 px padding', () => {
    render(<CheckOption bordered accessibilityHint="Turns monitoring on" checked={false} density="compact" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('co-card'));

    expect(style.minHeight).toBe('56px');
    expect(style.borderTopLeftRadius).toBe('10px');
    expect(style.paddingTop).toBe('5px');
    expect(style.paddingLeft).toBe('12px');
  });

  it('with bordered and checked, draws a different edge colour than unchecked', () => {
    const { rerender } = render(<CheckOption bordered accessibilityHint="Turns monitoring on" checked={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);
    const offEdge = getComputedStyle(screen.getByTestId('co-card')).borderTopColor;

    rerender(<CheckOption bordered checked accessibilityHint="Turns monitoring on" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    expect(getComputedStyle(screen.getByTestId('co-card')).borderTopColor).not.toBe(offEdge);
  });

  it('with bordered, checked and disabled, keeps the unchecked edge colour', () => {
    const { rerender } = render(<CheckOption bordered accessibilityHint="Turns monitoring on" checked={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);
    const offEdge = getComputedStyle(screen.getByTestId('co-card')).borderTopColor;

    rerender(<CheckOption bordered checked disabled accessibilityHint="Turns monitoring on" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    expect(getComputedStyle(screen.getByTestId('co-card')).borderTopColor).toBe(offEdge);
  });

  it('with bordered and a card style, applies the layout style to the card', () => {
    render(<CheckOption bordered accessibilityHint="Turns monitoring on" cardStyle={{ width: '100%' }} checked={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('co-card'));

    expect(style.width).toBe('100%');
  });
});
