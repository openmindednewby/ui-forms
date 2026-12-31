import { AA_NORMAL_TEXT_RATIO, contrastRatio, PRESETS, toUiTheme } from '@dloizides/design-tokens';
import type { UiTheme } from '@dloizides/ui-feedback';
import { render, screen } from '@testing-library/react';

import { filledSegmentTone } from './filledSegment';
import { SegmentedChoice } from './SegmentedChoice';
import { SegmentLook } from './SegmentLook';

const OPTIONS = [
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
];
const PRESET_THEMES = Object.entries(PRESETS).flatMap(([name, tokens]) =>
  (['light', 'dark'] as const).map((mode): [string, UiTheme] => [`${name} ${mode}`, toUiTheme(tokens, mode) as unknown as UiTheme]));

const renderChoice = (look?: SegmentLook): void => {
  render(<SegmentedChoice label="Kind" look={look} optionAccessibilityHint="Picks it" options={OPTIONS} testID="sc" value="two" onChange={jest.fn()} />);
};

describe('SegmentedChoice look', () => {
  it('with the filled look, fills only the chosen segment and keeps its tick', () => {
    renderChoice(SegmentLook.Filled);

    const [other, chosen] = [screen.getByTestId('sc-one'), screen.getByTestId('sc-two')];

    expect(getComputedStyle(chosen).backgroundColor).not.toBe(getComputedStyle(other).backgroundColor);
    expect(getComputedStyle(screen.getByText('✓ Two')).color).not.toBe(getComputedStyle(screen.getByText('One')).color);
    expect(chosen.textContent).toBe('✓ Two');
    expect(other.textContent).toBe('One');
  });

  it('with the filled look, is exactly as high as the 48 px field beside it', () => {
    renderChoice(SegmentLook.Filled);

    const group = getComputedStyle(screen.getByTestId('sc'));
    const segment = getComputedStyle(screen.getByTestId('sc-two'));

    expect([group.borderTopWidth, group.borderBottomWidth]).toEqual(['0px', '0px']);
    expect(segment.minHeight).toBe('48px');
    expect(segment.borderBottomWidth).toBe('1px');
  });

  it.each([
    [SegmentLook.Filled, '0.5'],
    [SegmentLook.Tinted, ''],
  ])('when disabled with the %s look, has opacity "%s"', (look, expected) => {
    render(<SegmentedChoice disabled label="Kind" look={look} optionAccessibilityHint="Picks it" options={OPTIONS} testID="sc" value="two" onChange={jest.fn()} />);

    const { opacity } = getComputedStyle(screen.getByTestId('sc'));

    expect(opacity).toBe(expected);
  });

  it('with no look, keeps the 3 px underline of the chosen segment', () => {
    renderChoice();

    const chosen = getComputedStyle(screen.getByTestId('sc-two'));

    expect(chosen.borderBottomWidth).toBe('3px');
  });
});

describe('filledSegmentTone', () => {
  it.each(PRESET_THEMES)('with the %s theme, writes the chosen label at 4.5:1 or more', (_name, theme) => {
    const tone = filledSegmentTone(theme, true);

    const ratio = contrastRatio(tone.ink, tone.fill);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it('with a white on-brand ink on a light primary, swaps to a readable ink', () => {
    const [, base] = PRESET_THEMES[0] as [string, UiTheme];
    const palette = { ...base.palette, primary: { ...base.palette.primary, 500: '#ffd166' }, onBrand: { 500: '#ffffff' } };

    const tone = filledSegmentTone({ ...base, palette } as unknown as UiTheme, true);

    expect(contrastRatio(tone.ink, tone.fill)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });
});
