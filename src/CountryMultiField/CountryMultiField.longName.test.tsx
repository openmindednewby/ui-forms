import { render, screen } from '@testing-library/react';

import { CountryMultiField } from './CountryMultiField';

const LONG = 'South Georgia & South Sandwich Islands';
const LABELS = { searchPlaceholder: 'Search', optionHint: 'Toggles', removeLabel: (name: string) => name, removeHint: 'Removes', noMatches: 'None' };

describe('CountryMultiField', () => {
  it('with a long country name, lets it take a second line in a row that keeps its 48 px floor', () => {
    render(<CountryMultiField accessibilityHint="Pick" accessibilityLabel="Country" labels={LABELS} options={[{ value: 'GS', label: LONG }]} testID="cmf" values={[]} onChange={jest.fn()} />);

    const oneLine = getComputedStyle(screen.getByText(LONG)).whiteSpace === 'nowrap';

    expect({ oneLine, floor: getComputedStyle(screen.getByTestId('cmf-option-GS')).minHeight }).toEqual({ oneLine: false, floor: '48px' });
  });
});
