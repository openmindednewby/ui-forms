import { render, screen } from '@testing-library/react';

import { NumberedSection } from './NumberedSection';

describe('NumberedSection', () => {
  it('with a step number, shows that number in the badge', () => {
    render(<NumberedSection step={3} testID="s3" title="How to start"><></></NumberedSection>);

    const badge = screen.getByTestId('s3-step');

    expect(badge.textContent).toBe('3');
  });

  it('with a title, names the group by its title', () => {
    render(<NumberedSection step={1} testID="s1" title="Real or test"><></></NumberedSection>);

    const group = screen.getByTestId('s1');

    expect(group.getAttribute('aria-label')).toBe('Real or test');
  });
});
