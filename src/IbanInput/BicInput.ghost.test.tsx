import { render, screen } from '@testing-library/react';

import { BicInput } from './BicInput';

const EMPTY_MASK = 'XXXXXXXX';

const renderBic = (value: string, placeholder?: string): void => {
  render(<BicInput accessibilityHint="Type the BIC" accessibilityLabel="BIC" placeholder={placeholder} testID="bic" value={value} onChange={jest.fn()} />);
};

describe('BicInput mask', () => {
  it('empty with example text, draws the example and no mask', () => {
    renderBic('', 'e.g. BCYPCY2N');

    expect(screen.getByTestId('bic').getAttribute('placeholder')).toBe('e.g. BCYPCY2N');
    expect(document.body.textContent).not.toContain('X');
  });

  it('empty without example text, draws the mask', () => {
    renderBic('');

    expect(document.body.textContent).toContain(EMPTY_MASK);
  });

  it('partly typed with example text, draws the rest of the mask', () => {
    renderBic('BCYP', 'e.g. BCYPCY2N');

    expect(document.body.textContent).toContain('BCYPXXXX');
  });
});
