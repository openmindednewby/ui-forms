import { render, screen } from '@testing-library/react';

import { NUMBERED_SECTION_FIXED_LINES, NumberedSection } from './NumberedSection';

describe('NumberedSection lines', () => {
  it('with the fixed lines, sets a 19 px title line and a 24 px badge line', () => {
    render(<NumberedSection lines={NUMBERED_SECTION_FIXED_LINES} step={2} testID="s2" title="Checks"><></></NumberedSection>);

    const badgeText = screen.getByTestId('s2-step').firstElementChild as HTMLElement;

    expect({ title: getComputedStyle(screen.getByRole('heading')).lineHeight, badge: getComputedStyle(badgeText).lineHeight }).toEqual({ title: '19px', badge: '24px' });
  });

  it('with no lines, keeps the inherited title line rather than the fixed 19 px', () => {
    render(<NumberedSection step={2} testID="s2" title="Checks"><></></NumberedSection>);

    const title = screen.getByRole('heading');

    expect(getComputedStyle(title).lineHeight).not.toBe('19px');
  });
});
