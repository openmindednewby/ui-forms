import { render, screen } from '@testing-library/react';

import { CHECK_CARD_ROOMY_PAD, CheckOption } from './CheckOption';

describe('CHECK_CARD_ROOMY_PAD', () => {
  it('as the card style of a bordered option, pads the card 8 / 12 px', () => {
    render(<CheckOption bordered accessibilityHint="Turns monitoring on" cardStyle={CHECK_CARD_ROOMY_PAD} checked={false} density="compact" label="Monitoring" testID="co" onToggle={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('co-card'));

    expect({ top: style.paddingTop, left: style.paddingLeft, minHeight: style.minHeight }).toEqual({ top: '8px', left: '12px', minHeight: '56px' });
  });
});
