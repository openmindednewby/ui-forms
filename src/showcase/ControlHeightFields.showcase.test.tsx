import { render, screen } from '@testing-library/react';

import { ControlHeightFieldsShowcase } from './ControlHeightFields.showcase';

describe('ControlHeightFieldsShowcase', () => {
  it('with two selects stacked, spaces them by the 12 px control gap', () => {
    render(<ControlHeightFieldsShowcase />);

    const style = getComputedStyle(screen.getByTestId('control-height-fields'));

    expect(style.gap).toBe('12px');
  });
});
