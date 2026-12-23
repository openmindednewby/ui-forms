import { render, screen } from '@testing-library/react';

import { UiProvider, type FeedbackTheme } from '@dloizides/ui-feedback';

import { CodeInput } from './CodeInput';

const theme: FeedbackTheme = {
  colors: {
    background: '#ffffff',
    surface: '#f0f0f0',
    surfaceElevated: '#fafafa',
    text: '#101010',
    textSecondary: '#505050',
    border: '#c0c0c0',
  },
  palette: { primary: { '500': '#0000aa' } },
  semantic: { error: { '500': '#aa0000' } },
};

const NARROWEST_ROW = 280;
const MIN_TAP = 44;

function px(element: Element, property: string): number {
  const value = Number.parseFloat(window.getComputedStyle(element).getPropertyValue(property));
  return Number.isNaN(value) ? 0 : value;
}

function renderSix(): HTMLElement {
  render(
    <UiProvider theme={theme} t={(key) => key}>
      <CodeInput accessibilityHint="hint" accessibilityLabel="code" digitLabel={(p, l) => `digit ${p} of ${l}`} testID="code" onComplete={jest.fn()} />
    </UiProvider>,
  );
  return screen.getByTestId('code');
}

describe('CodeInput layout', () => {
  it('with six boxes in a 280 px row, the minimum widths, gaps and separator fit', () => {
    const row = renderSix();
    const children = Array.from(row.children);
    const gaps = (children.length - 1) * Math.max(px(row, 'gap'), px(row, 'column-gap'));

    const needed = children.reduce((sum, child) => sum + Math.max(px(child, 'min-width'), child.tagName === 'INPUT' ? 0 : px(child, 'width')), gaps);

    expect(needed).toBeLessThanOrEqual(NARROWEST_ROW);
  });

  it('with six boxes, every box keeps a tap height of at least 44 px', () => {
    renderSix();

    const heights = screen.getAllByTestId(/^code-digit-\d$/).map((box) => px(box, 'height'));

    expect(heights.every((height) => height >= MIN_TAP)).toBe(true);
  });

  it('with six boxes, the separator sits between box 3 and box 4', () => {
    const row = renderSix();

    const order = Array.from(row.children).map((child) => (child.tagName === 'INPUT' ? 'box' : 'sep'));

    expect(order).toEqual(['box', 'box', 'box', 'sep', 'box', 'box', 'box']);
  });
});
