import { AA_NON_TEXT_RATIO, AA_NORMAL_TEXT_RATIO, contrastRatio, isHexColor } from '@dloizides/design-tokens';

const HEX_RADIX = 16;
const CHANNEL_WIDTH = 2;
const SHORT_HEX_LENGTH = 3;

function channelsOf(hex: string): number[] {
  const digits = hex.trim().replace('#', '');
  const full = digits.length === SHORT_HEX_LENGTH ? digits.replace(/./g, '$&$&') : digits;
  return (full.match(/../g) ?? []).map((pair) => parseInt(pair, HEX_RADIX));
}

/** The opaque colour a hex tint shows over a hex ground at the given alpha. */
export function tintOver(tint: string, ground: string, alpha: number): string {
  const base = channelsOf(ground);
  const mixed = channelsOf(tint).map((channel, index) => Math.round(channel * alpha + (base[index] ?? channel) * (1 - alpha)));
  return `#${mixed.map((channel) => channel.toString(HEX_RADIX).padStart(CHANNEL_WIDTH, '0')).join('')}`;
}

/** The first ink that reaches 4.5:1 on every fill, else the strongest; the first ink unchanged when a colour cannot be measured. */
export function readableChipInk(inks: readonly [string, ...string[]], fills: readonly string[]): string {
  const [preferred] = inks;
  if (![preferred, ...fills].every(isHexColor)) return preferred;
  const worst = (ink: string): number => Math.min(...fills.map((fill) => contrastRatio(ink, fill)));
  const measurable = inks.filter(isHexColor);
  const passing = measurable.find((ink) => worst(ink) >= AA_NORMAL_TEXT_RATIO);
  return passing ?? measurable.reduce((best, ink) => (worst(ink) > worst(best) ? ink : best), preferred);
}

/** True when a filled chip stands under 3:1 against a ground, so the fill alone does not show the selection. */
export function isFaintFill(fill: string, grounds: readonly string[]): boolean {
  return [fill, ...grounds].every(isHexColor) && grounds.some((ground) => contrastRatio(fill, ground) < AA_NON_TEXT_RATIO);
}
