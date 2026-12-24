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

  it.each([[PHONE, '44px'], [DESKTOP, '32px']])('with control at %i px, draws every control of the row %s high', (width, height) => {
    renderRow(width, 'control');

    const found = heights();

    expect(found).toEqual(all(height));
  });

  it('with control set on an outer provider, a nested provider keeps it', () => {
    renderRow(PHONE, 'control', true);

    const found = heights();

    expect(found).toEqual(all('44px'));
  });

  it.each([['native'], ['text'], ['date']])('with control on a phone, wraps the %s control in a tap area with no extra padding', (id) => {
    renderRow(PHONE, 'control');

    const area = getComputedStyle(screen.getByTestId(id).parentElement ?? document.body);

    expect([area.paddingTop, area.paddingBottom, area.marginTop, area.marginBottom]).toEqual(['0px', '0px', '0px', '0px']);
  });

  it.each([['native'], ['text'], ['date']])('with control on a phone, pressing the tap area beside the %s control focuses it', (id) => {
    renderRow(PHONE, 'control');
    const control = screen.getByTestId(id);

    fireEvent.click(control.parentElement ?? document.body);

    expect(document.activeElement).toBe(control);
  });

  it.each([['menu-trigger', 'menu-menu'], ['search', 'search-panel']])('with control on a phone, the %s trigger is tall enough to open %s with no extra tap layer', (id, list) => {
    renderRow(PHONE, 'control');
    const trigger = screen.getByTestId(id);

    fireEvent.click(trigger);

    expect({ layers: trigger.querySelectorAll('[data-testid="control-tap-area"]').length, lists: screen.queryAllByTestId(list).length }).toEqual({ layers: 0, lists: 1 });
  });

  it('with control, a text input in a row keeps the width share its style asks for', () => {
    renderRow(PHONE, 'control');

    const area = getComputedStyle(screen.getByTestId('text').parentElement ?? document.body);

    expect(area.flexGrow).toBe('1');
  });
});
