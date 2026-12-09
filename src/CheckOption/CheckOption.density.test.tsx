import { render, screen } from '@testing-library/react';

import { CheckOption } from './CheckOption';

describe('CheckOption density', () => {
  it('with no density, keeps the 6 px row padding', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('6px');
  });

  it('with compact density, drops the padding and keeps the 44 px floor', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('0px');
    expect(getComputedStyle(row).minHeight).toBe('44px');
  });

  it('with compact density and a hint, pads the row 6 px top and bottom for a 49.7 px row', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" hint="Costs 1 credit" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('6px');
    expect(getComputedStyle(row).paddingBottom).toBe('6px');
    expect(getComputedStyle(row).minHeight).toBe('44px');
  });

  it('with compact density and a hint, sets 20.3 and 17.4 px lines with no gap', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" hint="Costs 1 credit" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const hint = screen.getByText('Costs 1 credit');

    expect(getComputedStyle(hint).lineHeight).toBe('17.4px');
    expect(getComputedStyle(hint).marginTop).toBe('0px');
    expect(getComputedStyle(screen.getByText('Monitoring')).lineHeight).toBe('20.3px');
  });

  it('with compact density, a hint and no hint padding, centres the unpadded row in the 44 px floor', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" hint="Costs 1 credit" hintPadding={false} label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('0px');
    expect(getComputedStyle(row).alignItems).toBe('center');
    expect(getComputedStyle(row).minHeight).toBe('44px');
  });

  it('with no density and a hint, keeps the 2 px hint gap', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} hint="Costs 1 credit" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const hint = screen.getByText('Costs 1 credit');

    expect(getComputedStyle(hint).marginTop).toBe('2px');
  });

  it('with compact density and an empty hint, keeps the unpadded 44 px row', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" hint="" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('0px');
  });
});
