import { render, screen } from '@testing-library/react';

import { ChoiceChips } from './ChoiceChips';
import { ChipSelector } from '../ChipSelector';

const OPTIONS = [
  { value: 'strict', label: 'Strict' },
  { value: 'broad', label: 'Broad' },
];
const noop = (): void => undefined;

describe('ChoiceChips look', () => {
  it('with variant solid, paints the picked chip like a solid ChipSelector chip', () => {
    render(
      <>
        <ChoiceChips label="Matching" optionAccessibilityHint="Picks" options={OPTIONS} testID="cc" value="strict" variant="solid" onChange={noop} />
        <ChipSelector chipTestIDPrefix="ref" label="Ref" options={OPTIONS} singleSelectRole="radio" testID="ref" value="strict" variant="solid" onChange={noop} />
      </>,
    );

    const picked = window.getComputedStyle(screen.getByTestId('cc-strict')).backgroundColor;

    expect(picked).toBe(window.getComputedStyle(screen.getByTestId('ref-strict')).backgroundColor);
  });

  it('with labelHidden, keeps the label in the tree but takes it out of the layout', () => {
    render(<ChoiceChips labelHidden label="Matching" optionAccessibilityHint="Picks" options={OPTIONS} testID="cc-hidden" value="strict" onChange={noop} />);

    const label = window.getComputedStyle(screen.getByText('Matching'));

    expect([label.position, label.height]).toEqual(['absolute', '1px']);
  });

  it('without the look props, keeps the label in the layout', () => {
    render(<ChoiceChips label="Matching" optionAccessibilityHint="Picks" options={OPTIONS} testID="cc-default" value="strict" onChange={noop} />);

    const label = window.getComputedStyle(screen.getByText('Matching'));

    expect(label.position).not.toBe('absolute');
  });
});
