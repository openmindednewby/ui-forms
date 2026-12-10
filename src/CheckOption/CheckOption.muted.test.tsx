import { render, screen } from '@testing-library/react';

import { CheckOption } from './CheckOption';

jest.mock('@dloizides/ui-feedback', () => {
  const actual = jest.requireActual<typeof import('@dloizides/ui-feedback')>('@dloizides/ui-feedback');
  return {
    ...actual,
    useUi: () => {
      const ui = actual.useUi();
      return { ...ui, theme: { ...ui.theme, palette: { ...ui.theme.palette, surfaceMuted: { '500': ui.theme.colors.border } } } };
    },
  };
});

const rgbOf = (colour: string): string => (colour.match(/\d+/g) ?? []).slice(0, 3).join(',');

describe('CheckOption disabled card', () => {
  it('with bordered and disabled, fills the card with the theme muted surface', () => {
    render(<CheckOption bordered accessibilityHint="Turns liveness on" checked={false} label="Liveness" testID="rest" onToggle={jest.fn()} />);
    const muted = rgbOf(getComputedStyle(screen.getByTestId('rest-card')).borderTopColor);

    render(<CheckOption bordered checked disabled accessibilityHint="Added with MRZ" label="AML screening" testID="aml" onToggle={jest.fn()} />);

    expect(rgbOf(getComputedStyle(screen.getByTestId('aml-card')).backgroundColor)).toBe(muted);
  });
});
