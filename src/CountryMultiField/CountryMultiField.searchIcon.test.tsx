import { render, screen } from '@testing-library/react';

import { CountryListLook } from './CountryListLook';
import { CountryMultiField } from './CountryMultiField';

const LABELS = { searchPlaceholder: 'Search', optionHint: 'Toggles', removeLabel: (name: string) => name, removeHint: 'Removes', noMatches: 'None' };

function renderField(look?: CountryListLook): void {
  render(<CountryMultiField accessibilityHint="Pick" accessibilityLabel="Country" labels={LABELS} look={look} options={[]} testID="cmf" values={[]} onChange={jest.fn()} />);
}

describe('CountryMultiField', () => {
  it('with the spaced look, draws a hidden search icon before the text and keeps the label and 44 px height', () => {
    renderField(CountryListLook.Spaced);

    const input = screen.getByLabelText('Country');
    const icon = screen.queryByTestId('cmf-search-icon');

    expect({ hidden: icon?.getAttribute('aria-hidden'), presses: icon === null ? null : getComputedStyle(icon).pointerEvents, room: getComputedStyle(input).paddingLeft, height: getComputedStyle(input).minHeight }).toEqual({ hidden: 'true', presses: 'none', room: '36px', height: '44px' });
  });

  it('with no look, draws no search icon', () => {
    renderField();

    const icon = screen.queryByTestId('cmf-search-icon');

    expect(icon).toBeNull();
  });
});
