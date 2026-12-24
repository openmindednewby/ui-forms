import { render, screen } from '@testing-library/react';
import { useWindowDimensions } from 'react-native';

import { CONTROL_HEIGHT_PX } from '@dloizides/design-tokens';

import { SelectControl } from '../SelectControl/SelectControl';
import { SelectLookProvider, type SelectLook } from '../SelectControl/selectLook';
import { SearchSelect } from './SearchSelect';

jest.mock('react-native', () => ({
  ...jest.requireActual<Record<string, unknown>>('react-native'),
  useWindowDimensions: jest.fn(),
  AccessibilityInfo: { isReduceMotionEnabled: () => Promise.resolve(false), addEventListener: () => ({ remove: jest.fn() }) },
}));

const DESKTOP = 1280;
const PHONE = 360;
const OPTIONS = [{ label: 'Won', value: 'won' }];
const LABELS = { placeholder: 'Pick', search: 'Search', searchHint: 'Type to filter', recent: 'Recent', all: 'All', empty: 'No match', optionHint: 'Picks it', close: 'Close', closeHint: 'Closes the list' };

function boxOf(testID: string): Record<string, string> {
  const { height, minHeight, paddingTop, paddingLeft, borderTopLeftRadius, backgroundColor } = getComputedStyle(screen.getByTestId(testID));
  return { height, minHeight, paddingTop, paddingLeft, borderTopLeftRadius, backgroundColor };
}

function renderPair(look: SelectLook, width: number): void {
  jest.mocked(useWindowDimensions).mockReturnValue({ width, height: 800, scale: 1, fontScale: 1 });
  render(
    <SelectLookProvider look={look}>
      <SearchSelect accessibilityHint="Opens the list" accessibilityLabel="Search pick" labels={LABELS} options={OPTIONS} testID="search" value="won" onChange={jest.fn()} />
      <SelectControl accessibilityLabel="Plain pick" options={OPTIONS} testID="plain" value="won" onChange={jest.fn()} />
    </SelectLookProvider>,
  );
}

describe('SearchSelect look', () => {
  it.each([[DESKTOP, `${CONTROL_HEIGHT_PX}px`], [PHONE, '44px']])('under the field look at %i px, draws a %s box', (width, height) => {
    renderPair('field', width);

    const box = boxOf('search');

    expect(box.height).toBe(height);
  });

  it.each<[SelectLook, number]>([['field', DESKTOP], ['field', PHONE], ['default', DESKTOP]])('under the %s look at %i px, draws the same box as a SelectControl', (look, width) => {
    renderPair(look, width);

    const box = boxOf('search');

    expect(box).toEqual(boxOf('plain-trigger'));
  });
});
