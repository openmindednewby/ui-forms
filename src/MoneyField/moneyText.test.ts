import { draftMoney, settleMoney } from './moneyText';

describe('draftMoney', () => {
  it('with a comma as the decimal mark, stores a point', () => {
    const draft = draftMoney('12,5', 2);

    expect(draft).toBe('12.5');
  });

  it('with letters, spaces and a second point, keeps digits and the first point', () => {
    const draft = draftMoney('€ 1 2a.3.4', 4);

    expect(draft).toBe('12.34');
  });

  it('with more fraction digits than allowed, cuts the extra digits', () => {
    const draft = draftMoney('1.23456', 4);

    expect(draft).toBe('1.2345');
  });

  it('with a leading point, adds the zero', () => {
    const draft = draftMoney('.5', 2);

    expect(draft).toBe('0.5');
  });

  it('with zero places, drops the fraction', () => {
    const draft = draftMoney('7.9', 0);

    expect(draft).toBe('7');
  });

  it('with a minus sign, drops it', () => {
    const draft = draftMoney('-3', 2);

    expect(draft).toBe('3');
  });
});

describe('settleMoney', () => {
  it('with a short fraction, pads it to the places', () => {
    const settled = settleMoney('1.5', 4);

    expect(settled).toBe('1.5000');
  });

  it('with leading zeros and no fraction, strips them and adds the fraction', () => {
    const settled = settleMoney('007', 2);

    expect(settled).toBe('7.00');
  });

  it('with only zeros, keeps one zero', () => {
    const settled = settleMoney('000.', 2);

    expect(settled).toBe('0.00');
  });

  it('with zero places, returns the whole part', () => {
    const settled = settleMoney('12', 0);

    expect(settled).toBe('12');
  });

  it('with an empty value, stays empty', () => {
    const settled = settleMoney('', 2);

    expect(settled).toBe('');
  });
});
