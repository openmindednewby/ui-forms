import { render, screen } from '@testing-library/react';

import { ChoiceCards, type ChoiceCardOption } from './ChoiceCards';
import type { FormDensity } from './FormDensity';

const OPTIONS: ReadonlyArray<ChoiceCardOption<'real' | 'test'>> = [
  { value: 'real', title: 'Real', line: 'Live checks.', accessibilityHint: 'Starts a real applicant' },
  { value: 'test', title: 'Test', line: 'Specimen files.', accessibilityHint: 'Starts a test applicant' },
];

const boxOf = (element: HTMLElement): string => {
  const style = getComputedStyle(element);
  return [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth, style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].join(' ');
};

describe('ChoiceCards box', () => {
  it.each<FormDensity>(['regular', 'compact'])('with %s density, draws the selected card with the same border and padding as the unselected one', (density) => {
    render(<ChoiceCards accessibilityLabel="Run as" density={density} options={OPTIONS} testID="kind" value="test" onChange={jest.fn()} />);

    const selected = boxOf(screen.getByTestId('kind-test'));

    expect(selected).toBe(boxOf(screen.getByTestId('kind-real')));
  });

  it('with a choice, rings the selected card with an inset shadow and leaves the unselected one without', () => {
    render(<ChoiceCards accessibilityLabel="Run as" options={OPTIONS} testID="kind" value="test" onChange={jest.fn()} />);

    const ring = getComputedStyle(screen.getByTestId('kind-test')).boxShadow;

    expect(ring).toContain('inset');
    expect(getComputedStyle(screen.getByTestId('kind-real')).boxShadow).toBe('');
  });
});
