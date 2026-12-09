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

  it('with compact density and a hint, pads the row so the hint line fits inside it', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" hint="Costs 1 credit" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('8px');
    expect(getComputedStyle(row).paddingBottom).toBe('8px');
    expect(getComputedStyle(row).minHeight).toBe('44px');
  });

  it('with compact density and an empty hint, keeps the unpadded 44 px row', () => {
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} density="compact" hint="" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const row = screen.getByTestId('co');

    expect(getComputedStyle(row).paddingTop).toBe('0px');
  });
});
