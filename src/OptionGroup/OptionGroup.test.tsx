import { render, screen } from '@testing-library/react';

import { OptionGroup } from './OptionGroup';

describe('OptionGroup', () => {
  it('with a title, names the group by its title for assistive tech', () => {
    render(<OptionGroup testID="og" title="Screening"><></></OptionGroup>);

    const group = screen.getByTestId('og');

    expect(group.getAttribute('role')).toBe('group');
    expect(group.getAttribute('aria-label')).toBe('Screening');
  });

  it('by default, draws the rule above the group', () => {
    render(<OptionGroup testID="og-rule" title="Screening"><></></OptionGroup>);

    const width = getComputedStyle(screen.getByTestId('og-rule')).borderTopWidth;

    expect(width).not.toBe('0px');
  });

  it('with divided off, draws no rule and no top padding', () => {
    render(<OptionGroup divided={false} testID="og-plain" title="Run as"><></></OptionGroup>);

    const style = getComputedStyle(screen.getByTestId('og-plain'));

    expect(style.paddingTop).toBe('0px');
  });
});
