import { render, screen } from '@testing-library/react';
import { useWindowDimensions } from 'react-native';

import { SelectLookProvider, selectLookMetrics } from '../../SelectControl/selectLook';
import { DateRangeControl } from '../DateRangeControl';

jest.mock('react-native', () => ({
  ...jest.requireActual<Record<string, unknown>>('react-native'),
  useWindowDimensions: jest.fn(),
}));

const PHONE_WIDTH = 360;
const DESKTOP_WIDTH = 1280;
const VIEWPORT_HEIGHT = 800;
const MIN_TOUCH_PX = 44;
const TID = 'wdr-touch';

function renderAt(width: number, fieldLook: boolean): HTMLElement[] {
  jest.mocked(useWindowDimensions).mockReturnValue({ width, height: VIEWPORT_HEIGHT, scale: 1, fontScale: 1 });
  const control = <DateRangeControl fromLabel="From" testID={TID} toLabel="To" value={{ from: '', to: '' }} onChange={jest.fn()} />;
  render(fieldLook ? <SelectLookProvider look="field">{control}</SelectLookProvider> : control);
  return [screen.getByTestId(`${TID}-from`), screen.getByTestId(`${TID}-to`)];
}

function tapBox(input: HTMLElement): { stretched: boolean; minHeight: number } {
  return { stretched: input.style.alignSelf === 'stretch', minHeight: parseFloat(input.style.minHeight) };
}

describe('WebDateRange touch target', () => {
  it.each([false, true])('at 360 each date input is >= 44 px tall (field look: %s)', (fieldLook) => {
    const inputs = renderAt(PHONE_WIDTH, fieldLook);

    const boxes = inputs.map(tapBox);

    expect(boxes.every((box) => box.stretched && box.minHeight >= MIN_TOUCH_PX)).toBe(true);
  });

  it('at 360 in the field look, the box keeps the 44 px look height and each input overlaps its 1 px border', () => {
    const [from] = renderAt(PHONE_WIDTH, true);

    const box = (from.parentElement as HTMLElement).style;

    expect({ height: box.height, boxPadding: parseFloat(box.paddingBlock), inputMargin: from.style.marginBlock }).toEqual({ height: '44px', boxPadding: 0, inputMargin: '-1px' });
  });

  it('at 360 with the control phone height, the box keeps the 44 px touch height and each input overlaps its 1 px border', () => {
    jest.mocked(useWindowDimensions).mockReturnValue({ width: PHONE_WIDTH, height: VIEWPORT_HEIGHT, scale: 1, fontScale: 1 });
    render(<SelectLookProvider look="field" phoneHeight="control"><DateRangeControl fromLabel="From" testID={TID} toLabel="To" value={{ from: '', to: '' }} onChange={jest.fn()} /></SelectLookProvider>);
    const from = screen.getByTestId(`${TID}-from`);

    const box = { height: (from.parentElement as HTMLElement).style.height, inputMinHeight: from.style.minHeight, inputMargin: from.style.marginBlock };

    expect(box).toEqual({ height: '44px', inputMinHeight: '44px', inputMargin: '-1px' });
  });

  it('at 1280 in the field look, the box keeps the look height and the inputs carry its vertical padding', () => {
    const metrics = selectLookMetrics({ look: 'field' }, DESKTOP_WIDTH);
    const [from] = renderAt(DESKTOP_WIDTH, true);

    const look = { box: (from.parentElement as HTMLElement).style.height, inputPadding: parseFloat(from.style.paddingBlock), inputMinHeight: from.style.minHeight, inputMargin: from.style.marginBlock };

    expect(look).toEqual({ box: `${metrics?.height}px`, inputPadding: metrics?.paddingVertical, inputMinHeight: '', inputMargin: '' });
  });
});
