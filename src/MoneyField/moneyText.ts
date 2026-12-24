const DECIMAL_POINT = '.';
const NOT_MONEY_CHARACTERS = /[^\d.]/g;
const LEADING_ZEROS = /^0+(?=\d)/;

/** Cleans typed text into a decimal string: digits and one point, at most `places` fraction digits. */
export function draftMoney(text: string, places: number): string {
  const clean = text.replace(/,/g, DECIMAL_POINT).replace(NOT_MONEY_CHARACTERS, '');
  const point = clean.indexOf(DECIMAL_POINT);
  if (point < 0) {return clean;}
  const whole = clean.slice(0, point);
  if (places === 0) {return whole;}
  const fraction = clean.slice(point + 1).split(DECIMAL_POINT).join('').slice(0, places);
  return `${whole === '' ? '0' : whole}${DECIMAL_POINT}${fraction}`;
}

/** Completes a drafted decimal string on leave: no leading zeros, fraction padded to `places`. */
export function settleMoney(value: string, places: number): string {
  if (value === '') {return '';}
  const [whole = '', fraction = ''] = value.split(DECIMAL_POINT);
  const settledWhole = whole === '' ? '0' : whole.replace(LEADING_ZEROS, '');
  if (places === 0) {return settledWhole;}
  return `${settledWhole}${DECIMAL_POINT}${fraction.padEnd(places, '0')}`;
}
