import { addMonthSteps, isUsableMonth, nextFocusMonth } from './isoMonth';

describe('addMonthSteps', () => {
  it.each([['2026-12', 1, '2027-01'], ['2026-01', -1, '2025-12'], ['2026-05', 12, '2027-05']])('from %s by %i, gives %s', (month, steps, expected) => {
    const moved = addMonthSteps(month, steps);

    expect(moved).toBe(expected);
  });
});

describe('isUsableMonth', () => {
  it.each([['2026-11', true], ['2026-13', false], ['2026-1', false], ['2026-11-05', false], ['0202-11', false], ['2026-10', false], ['2027-04', false]])('with %s between 2026-11 and 2027-03, is %s', (month, expected) => {
    const usable = isUsableMonth(month, { min: '2026-11', max: '2027-03' });

    expect(usable).toBe(expected);
  });
});

describe('nextFocusMonth', () => {
  it.each([
    ['ArrowLeft', '2026-04'], ['ArrowRight', '2026-06'], ['ArrowUp', '2026-02'], ['ArrowDown', '2026-08'],
    ['Home', '2026-04'], ['End', '2026-06'], ['PageUp', '2025-05'], ['PageDown', '2027-05'],
  ])('from May 2026 on %s, gives %s', (key, expected) => {
    const next = nextFocusMonth('2026-05', key);

    expect(next).toBe(expected);
  });

  it('on a key that is no grid move, gives null', () => {
    const next = nextFocusMonth('2026-05', 'a');

    expect(next).toBeNull();
  });
});
