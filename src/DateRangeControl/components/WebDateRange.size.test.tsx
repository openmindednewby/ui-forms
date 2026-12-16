import { render, screen } from '@testing-library/react';
import { useWindowDimensions } from 'react-native';

import { FieldLookProvider, fieldSizeBox } from '../../FieldLook/fieldLook';
import { DateRangeControl } from '../DateRangeControl';

jest.mock('react-native', () => ({
  ...jest.requireActual<Record<string, unknown>>('react-native'),
  useWindowDimensions: jest.fn(),
}));

const PHONE_WIDTH = 360;
const DESKTOP_WIDTH = 1280;
const VIEWPORT_HEIGHT = 800;
const MIN_TOUCH_PX = 44;
const TID = 'wdr-size';

function renderCompactAt(width: number): { box: CSSStyleDeclaration; from: CSSStyleDeclaration; to: CSSStyleDeclaration } {
  jest.mocked(useWindowDimensions).mockReturnValue({ width, height: VIEWPORT_HEIGHT, scale: 1, fontScale: 1 });
  render(
    <FieldLookProvider size="compact">
      <DateRangeControl fromLabel="From" testID={TID} toLabel="To" value={{ from: '', to: '' }} onChange={jest.fn()} />
    </FieldLookProvider>,
  );
  const from = screen.getByTestId(`${TID}-from`);
  return { box: (from.parentElement as HTMLElement).style, from: from.style, to: screen.getByTestId(`${TID}-to`).style };
}

describe('WebDateRange field size', () => {
  it('at 1280 inside a compact FieldLookProvider, the range box takes the compact field height', () => {
    const compact = fieldSizeBox('compact', { width: DESKTOP_WIDTH, isTouch: false });

    const { box } = renderCompactAt(DESKTOP_WIDTH);

    expect({ height: box.height, minHeight: box.minHeight }).toEqual({ height: `${compact?.height}px`, minHeight: `${compact?.minHeight}px` });
  });

  it('at 1280 inside a compact FieldLookProvider, the box adds no start inset and the from input carries the field padding', () => {
    const compact = fieldSizeBox('compact', { width: DESKTOP_WIDTH, isTouch: false });

    const { box, from, to } = renderCompactAt(DESKTOP_WIDTH);

    expect({ boxStart: parseFloat(box.paddingInlineStart || '0'), boxInline: box.paddingInline, fromStart: from.paddingInlineStart, toStart: parseFloat(to.paddingInlineStart || '0') }).toEqual({ boxStart: 0, boxInline: '', fromStart: `${compact?.paddingHorizontal}px`, toStart: 0 });
  });

  it('at 1280 inside a compact FieldLookProvider, the calendar button is as tall as the range box, so its icon stays centred', () => {
    renderCompactAt(DESKTOP_WIDTH);

    const button = screen.getByTestId(`${TID}-calendar`);

    expect({ height: getComputedStyle(button).height, minHeight: getComputedStyle(button).minHeight }).toEqual({ height: '100%', minHeight: expect.not.stringMatching(/^[1-9]/u) });
  });

  it('at 360 inside a compact FieldLookProvider, each date input is >= 44 px tall', () => {
    const { from, to } = renderCompactAt(PHONE_WIDTH);

    const heights = [from, to].map((style) => ({ stretched: style.alignSelf === 'stretch', minHeight: parseFloat(style.minHeight) }));

    expect(heights.every((h) => h.stretched && h.minHeight >= MIN_TOUCH_PX)).toBe(true);
  });
});
