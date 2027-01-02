import { formatDisplay, formatShort, parseTyped } from './formatDate';

const DAY = '2026-12-15';

describe('parseTyped with the form the field shows', () => {
  it.each([
    ['15 Dec 2026', DAY],
    ['Tue 15 Dec 2026', DAY],
    ['tue, 15 dec 2026', DAY],
    ['  Tue  15 Dec  2026 ', DAY],
    ['15/12/2026', DAY],
    ['29 Feb 2028', '2028-02-29'],
  ])('in en-GB, reads "%s"', (text, expected) => {
    expect(parseTyped(text, 'en-GB')).toBe(expected);
  });

  it.each([
    ['a weekday that is not that of the day', 'Mon 15 Dec 2026'],
    ['a day the month does not have', '31 Feb 2026'],
    ['a month that does not exist', '15 Foo 2026'],
    ['a year that is not finished', '15 Dec 202'],
    ['no year', '15 Dec'],
    ['more text', '15 Dec 2026 noon'],
    ['the order of another language', 'Dec 15 2026'],
  ])('in en-GB with %s, reads nothing', (_why, text) => {
    expect(parseTyped(text, 'en-GB')).toBeNull();
  });

  it.each([
    ['en-GB', '15 Sep 2026'],
    ['en-GB', 'Tue 15 Sept 2026'],
    ['en-US', 'Sep 15 2026'],
    ['en-US', 'Sept 15 2026'],
  ])('in %s, reads both short forms of September: "%s"', (locale, text) => {
    expect(parseTyped(text, locale)).toBe('2026-09-15');
  });

  it('with a wrong weekday before the other short form of September, reads nothing', () => {
    expect(parseTyped('Mon 15 Sep 2026', 'en-GB')).toBeNull();
  });

  it.each(['en-GB', 'en-US', 'el-GR', 'de-DE', 'fr-FR'])('in %s, reads back every month as it is shown, with and without the weekday', (locale) => {
    const days = Array.from({ length: 12 }, (_unused, index) => `2027-${String(index + 1).padStart(2, '0')}-09`);

    const read = days.map((day) => [parseTyped(formatDisplay(day, locale), locale), parseTyped(formatShort(day, locale), locale)]);

    expect(read).toEqual(days.map((day) => [day, day]));
  });
});
