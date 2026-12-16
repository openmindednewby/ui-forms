import React from 'react';

import { useWindowDimensions } from 'react-native';

import { fireEvent, render, screen } from '@testing-library/react';

import { FieldLookProvider } from '../FieldLook';
import { DateField } from '../DateField';
import { SearchSelect } from '../SearchSelect/SearchSelect';
import { ThemedTextInput } from '../ThemedTextInput/ThemedTextInput';
import { SelectControl } from './SelectControl';
import { SelectLookProvider, type SelectPhoneHeight } from './selectLook';

jest.mock('react-native', () => ({
  ...jest.requireActual<Record<string, unknown>>('react-native'),
  useWindowDimensions: jest.fn(),
  AccessibilityInfo: { isReduceMotionEnabled: () => Promise.resolve(false), addEventListener: () => ({ remove: jest.fn() }) },
}));

const PHONE = 360;
const DESKTOP = 1280;
const OPTIONS = [{ label: 'Won', value: 'won' }];
const LABELS = { placeholder: 'Pick', search: 'Search', searchHint: 'Type', recent: 'Recent', all: 'All', empty: 'None', optionHint: 'Picks', close: 'Close', closeHint: 'Closes' };
const IDS = ['menu-trigger', 'native', 'search', 'text', 'date'];
const noop = (): void => undefined;

const Row = (): React.ReactElement => (
  <FieldLookProvider size="compact">
    <SelectControl accessibilityLabel="Menu" options={OPTIONS} testID="menu" value="won" onChange={noop} />
    <SelectControl native accessibilityLabel="Native" options={OPTIONS} testID="native" value="won" onChange={noop} />
    <SearchSelect accessibilityHint="Opens" accessibilityLabel="Search" labels={LABELS} options={OPTIONS} testID="search" value="won" onChange={noop} />
    <ThemedTextInput style={{ flex: 1 }} testID="text" />
    <DateField accessibilityHint="Date" label="Date" testID="date" value="" onChange={noop} />
  </FieldLookProvider>
);

function renderRow(width: number, phoneHeight?: SelectPhoneHeight, nested = false): void {
  jest.mocked(useWindowDimensions).mockReturnValue({ width, height: 800, scale: 1, fontScale: 1 });
  render(<SelectLookProvider look="field" phoneHeight={phoneHeight}>{nested ? <SelectLookProvider look="field"><Row /></SelectLookProvider> : <Row />}</SelectLookProvider>);
}

const heights = (): string[] => IDS.map((id) => getComputedStyle(screen.getByTestId(id)).height);
const all = (height: string): string[] => IDS.map(() => height);

describe('SelectLookProvider phoneHeight', () => {
  it('without the option on a phone, keeps every control at 44 px and adds no tap area', () => {
    renderRow(PHONE);

    const found = { heights: heights(), tapAreas: screen.queryAllByTestId('control-tap-area').length };

    expect(found).toEqual({ heights: all('44px'), tapAreas: 0 });
  });

  it.each([[PHONE], [DESKTOP]])('with control at %i px, draws every control of the row 32 px high', (width) => {
    renderRow(width, 'control');

    const found = heights();

    expect(found).toEqual(all('32px'));
  });

  it('with control set on an outer provider, a nested provider keeps it', () => {
    renderRow(PHONE, 'control', true);

    const found = heights();

    expect(found).toEqual(all('32px'));
  });

  it.each([['native'], ['text'], ['date']])('with control on a phone, wraps the %s control in a 44 px tap area that takes 32 px of layout', (id) => {
    renderRow(PHONE, 'control');

    const area = getComputedStyle(screen.getByTestId(id).parentElement ?? document.body);

    expect([area.paddingTop, area.paddingBottom, area.marginTop, area.marginBottom]).toEqual(['6px', '6px', '-6px', '-6px']);
  });

  it.each([['native'], ['text'], ['date']])('with control on a phone, pressing the tap area beside the %s control focuses it', (id) => {
    renderRow(PHONE, 'control');
    const control = screen.getByTestId(id);

    fireEvent.click(control.parentElement ?? document.body);

    expect(document.activeElement).toBe(control);
  });

  it.each([['menu-trigger', 'menu-menu'], ['search', 'search-panel']])('with control on a phone, pressing the tap area around %s opens %s', (id, list) => {
    renderRow(PHONE, 'control');
    const area = screen.getByTestId(id).querySelector('[data-testid="control-tap-area"]') ?? document.body;
    const edges = [getComputedStyle(area).top, getComputedStyle(area).bottom];

    fireEvent.click(area);

    expect({ edges, lists: screen.queryAllByTestId(list).length }).toEqual({ edges: ['-7px', '-7px'], lists: 1 });
  });

  it('with control, a text input in a row keeps the width share its style asks for', () => {
    renderRow(PHONE, 'control');

    const area = getComputedStyle(screen.getByTestId('text').parentElement ?? document.body);

    expect(area.flexGrow).toBe('1');
  });
});
