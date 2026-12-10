import { render, screen } from '@testing-library/react';

import { CheckOption, checkCardEdge } from './CheckOption';

const COLORS = { strong: 'rgb(10, 122, 172)', bright: 'rgb(56, 189, 248)', rest: 'rgb(213, 220, 230)' };

describe('checkCardEdge', () => {
  it('with a checked card, draws a strong border and a 3 px bright bar inside the left edge', () => {
    const edge = checkCardEdge({ on: true, colors: COLORS });

    expect(edge).toEqual({ borderColor: COLORS.strong, boxShadow: `inset 3px 0 0 ${COLORS.bright}` });
  });

  it('with an unchecked card, draws only the resting border and no bar', () => {
    const edge = checkCardEdge({ on: false, colors: COLORS });

    expect(edge).toEqual({ borderColor: COLORS.rest });
  });
});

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

  it('with bordered, checked and locked, fills the card like a disabled card', () => {
    render(<CheckOption bordered checked disabled accessibilityHint="Added with MRZ" label="AML screening" testID="off" onToggle={jest.fn()} />);
    const mutedFill = getComputedStyle(screen.getByTestId('off-card')).backgroundColor;
    render(<CheckOption bordered checked locked accessibilityHint="Added with MRZ" label="AML screening" testID="aml" onToggle={jest.fn()} />);

    const lockedFill = getComputedStyle(screen.getByTestId('aml-card')).backgroundColor;

    expect(lockedFill).toBe(mutedFill);
  });

  it('with bordered and a card style, applies the layout style to the card', () => {
    render(<CheckOption bordered accessibilityHint="Turns monitoring on" cardStyle={{ width: '100%' }} checked={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('co-card'));

    expect(style.width).toBe('100%');
  });
});
