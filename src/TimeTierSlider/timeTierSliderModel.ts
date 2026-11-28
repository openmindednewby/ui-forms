export interface TimeTierLimits {
  min: number;
  max: number;
  minGap: number;
}

export interface TierSpan {
  start: number;
  end: number;
}

const clamp = (value: number, low: number, high: number): number => Math.min(Math.max(value, low), high);

/** Where a value sits on the track, from 0 (min) to 1 (max). */
export function valueToRatio(value: number, limits: TimeTierLimits): number {
  const span = limits.max - limits.min;
  if (span <= 0) return 0;
  return clamp((value - limits.min) / span, 0, 1);
}

/** Moves one handle toward a target, kept inside the range and at least `minGap` from its neighbours. */
export function moveHandle(
  values: readonly number[],
  index: number,
  target: number,
  limits: TimeTierLimits
): number[] {
  const current = values[index] ?? limits.min;
  const before = values[index - 1];
  const after = values[index + 1];
  const previous = before !== undefined ? before + limits.minGap : limits.min;
  const next = after !== undefined ? after - limits.minGap : limits.max;
  const low = Math.max(previous, limits.min);
  const high = Math.min(next, limits.max);
  const placed = high < low ? current : clamp(target, low, high);
  return values.map((value, position) => (position === index ? placed : value));
}

/** The tiers between the handles: one more span than there are handles. */
export function tierSpans(values: readonly number[], limits: TimeTierLimits): TierSpan[] {
  const stops = [0, ...values.map((value) => valueToRatio(value, limits)), 1];
  return stops.slice(1).map((end, position) => ({ start: stops[position] ?? 0, end }));
}

/** Converts a drag distance in pixels into a value distance on a track of the given width. */
export function pixelsToValue(pixels: number, trackWidth: number, limits: TimeTierLimits): number {
  if (trackWidth <= 0) return 0;
  return (pixels / trackWidth) * (limits.max - limits.min);
}
