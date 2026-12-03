import { AA_NORMAL_TEXT_RATIO, contrastRatio, PRESETS, toUiTheme, type UiThemeConfig } from '@dloizides/design-tokens';
import { UiProvider } from '@dloizides/ui-feedback';
import { render, screen } from '@testing-library/react';

import { ChipSelector } from './ChipSelector';
import { buildChipColors } from './utils/chipColors';
import { chipFill, outlineRest } from './utils/chipLook';

const HEX_RADIX = 16;
const OPTIONS = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }];
const PALE_PRIMARY = '#38bdf8';
const BASE_TOKENS = Object.values(PRESETS)[0]!;
const TOKEN_SETS = Object.entries({ ...PRESETS, 'pale primary': { ...BASE_TOKENS, primary: PALE_PRIMARY, onBrand: undefined } });
const THEMES = TOKEN_SETS.flatMap(([name, tokens]) =>
  (['light', 'dark'] as const).map((mode): [string, UiThemeConfig] => [`${name} ${mode}`, toUiTheme(tokens, mode)]),
);

const noop = (): void => undefined;

function over(tint: string, ground: string): string {
  const [r = 0, g = 0, b = 0, alpha = 1] = (tint.match(/[\d.]+/g) ?? []).map(Number);
  const mixed = [r, g, b].map((channel, index) => {
    const base = parseInt(ground.slice(1 + index * 2, 3 + index * 2), HEX_RADIX);
    return Math.round(channel * alpha + base * (1 - alpha)).toString(HEX_RADIX).padStart(2, '0');
  });
  return `#${mixed.join('')}`;
}

function groundsOf(theme: UiThemeConfig): string[] {
  return [theme.colors.background, theme.colors.surface, theme.colors.surfaceElevated];
}

function worst(ink: string, fills: string[]): number {
  return Math.min(...fills.map((fill) => contrastRatio(ink, fill)));
}

describe('ChipSelector contrast', () => {
  it.each(THEMES)('with a selected outline chip in %s, keeps the label at 4.5:1 on the tint', (_name, theme) => {
    const colors = buildChipColors(theme.colors, theme.palette);

    const look = outlineRest(colors, { tone: 'default', selected: true, active: true });

    const fills = groundsOf(theme).map((ground) => over(look.backgroundColor, ground));
    expect(worst(look.textColor, fills)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(THEMES)('with a hovered outline chip in %s, keeps the label at 4.5:1 on the rest fill', (_name, theme) => {
    const colors = buildChipColors(theme.colors, theme.palette);

    const look = outlineRest(colors, { tone: 'default', selected: false, active: true });

    expect(worst(look.textColor, [look.backgroundColor])).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(THEMES)('with a selected solid chip in %s and no onBrand scale, keeps the label at 4.5:1 on the fill', (_name, theme) => {
    const colors = buildChipColors(theme.colors, { primary: theme.palette.primary });

    const ratio = contrastRatio(colors.onPrimary, colors.primary);

    expect(ratio).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });

  it.each(THEMES)('with the strong ink as selected fill in %s, keeps the label at 4.5:1 on it', (_name, theme) => {
    const colors = buildChipColors(theme.colors, theme.palette);

    const fill = chipFill({ selected: true, selectedFill: colors.textStrong, ink: colors.textStrong, onDarkInk: colors.onPrimary, lightInk: colors.surface, rest: { backgroundColor: colors.muted, textColor: colors.textStrong } });

    expect(contrastRatio(fill.textColor, fill.backgroundColor)).toBeGreaterThanOrEqual(AA_NORMAL_TEXT_RATIO);
  });
});

describe('ChipSelector selected mark', () => {
  function checksFor(primary: string, variant: 'solid' | 'outline'): string[] {
    const base = toUiTheme(BASE_TOKENS);
    const theme = { ...base, colors: { ...base.colors, background: '#ffffff', surface: '#ffffff' }, palette: { primary: { '500': primary } } };
    render(
      <UiProvider t={(key) => key} theme={theme}>
        <ChipSelector options={OPTIONS} value="a" variant={variant} onChange={noop} />
      </UiProvider>,
    );
    return screen.queryAllByTestId(/-check$/).map((node) => node.getAttribute('data-testid') ?? '');
  }

  it('with the outline variant, marks only the selected chip with a check', () => {
    const checks = checksFor('#1d4ed8', 'outline');

    expect(checks).toEqual(['chip-selector-chip-a-check']);
  });

  it('with a solid fill under 3:1 against the page, marks the selected chip with a check', () => {
    const checks = checksFor('#7dd3fc', 'solid');

    expect(checks).toEqual(['chip-selector-chip-a-check']);
  });

  it('with a solid fill over 3:1 against the page, adds no check', () => {
    const checks = checksFor('#1d4ed8', 'solid');

    expect(checks).toEqual([]);
  });
});
