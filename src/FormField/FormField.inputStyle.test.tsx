import { render, screen } from '@testing-library/react';

import { FormField } from './FormField';

describe('FormField inputStyle', () => {
  it('with an inputStyle, draws the input at that height, padding and radius', () => {
    render(<FormField labelHidden inputStyle={{ height: 44.3, minHeight: 44, paddingVertical: 11, paddingHorizontal: 10, borderRadius: 6 }} label="Search asset" value="" />);

    const input = getComputedStyle(screen.getByTestId('form-field-input'));
    expect({ height: input.height, minHeight: input.minHeight, padV: input.paddingTop, padH: input.paddingLeft, radius: input.borderTopLeftRadius }).toEqual({ height: '44.3px', minHeight: '44px', padV: '11px', padH: '10px', radius: '6px' });
  });

  it('without an inputStyle, keeps the shared box padding', () => {
    render(<FormField labelHidden label="Search asset" value="" />);

    const input = getComputedStyle(screen.getByTestId('form-field-input'));
    expect(input.paddingTop).not.toBe('11px');
  });
});
