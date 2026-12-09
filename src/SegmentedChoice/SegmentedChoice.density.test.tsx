import { render, screen } from '@testing-library/react';

import { SegmentedChoice } from './SegmentedChoice';

const OPTIONS = [
  { value: 'real', label: 'Real check' },
  { value: 'test', label: 'Test (mock)' },
];

describe('SegmentedChoice density', () => {
  it('with no density, keeps the 48 px touch-floor segment', () => {
    render(<SegmentedChoice label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc" value="real" onChange={jest.fn()} />);

    const segment = screen.getByTestId('sc-test');

    expect(getComputedStyle(segment).minHeight).toBe('48px');
  });

  it('with compact density, draws a 44 px segment with 13 px text', () => {
    render(<SegmentedChoice density="compact" label="Run as" optionAccessibilityHint="Runs this way" options={OPTIONS} testID="sc" value="real" onChange={jest.fn()} />);

    const segment = screen.getByTestId('sc-test');

    expect(getComputedStyle(segment).minHeight).toBe('44px');
    expect(getComputedStyle(screen.getByText('Test (mock)')).fontSize).toBe('13px');
  });
});
