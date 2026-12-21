import { render, screen } from '@testing-library/react';

import { CountryListLook } from './CountryListLook';
import { CountryMultiField, type CountryMultiFieldProps } from './CountryMultiField';

const LABELS = { searchPlaceholder: 'Search', optionHint: 'Toggles', removeLabel: (name: string) => name, removeHint: 'Removes', noMatches: 'None' };

function fieldBox(props: Pick<CountryMultiFieldProps, 'look' | 'listMaxHeight'>): Record<string, string> {
  render(<CountryMultiField {...props} accessibilityHint="Pick" accessibilityLabel="Country" labels={LABELS} options={[{ value: 'CY', label: 'Cyprus' }]} testID="cmf" values={[]} onChange={jest.fn()} />);
  const row = screen.getByTestId('cmf-option-CY');
  const box = getComputedStyle(row.firstElementChild as Element);
  return { rowHeight: getComputedStyle(row).minHeight, radius: getComputedStyle(row).borderTopLeftRadius, box: box.width, boxEdge: box.borderTopWidth, boxRoom: box.marginRight, search: getComputedStyle(screen.getByTestId('cmf-search')).minHeight, list: getComputedStyle(screen.getByTestId('cmf-options')).maxHeight };
}

describe('CountryMultiField', () => {
  it('with the spaced look and a list height, draws a 16 px box, 48 px rounded rows and a 44 px search box', () => {
    const box = fieldBox({ look: CountryListLook.Spaced, listMaxHeight: 240 });

    expect(box).toEqual({ rowHeight: '48px', radius: '8px', box: '16px', boxEdge: '1.5px', boxRoom: '10px', search: '44px', list: '240px' });
  });

  it('with no look, keeps the 18 px box, the 48 px search box and the 288 px list', () => {
    const box = fieldBox({});

    expect(box).toMatchObject({ rowHeight: '48px', radius: '4px', box: '18px', boxEdge: '1px', search: '48px', list: '288px' });
  });
});
