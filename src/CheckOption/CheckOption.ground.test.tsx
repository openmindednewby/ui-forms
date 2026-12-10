import { checkCardBright, checkCardGround } from './CheckOption';

const GROUNDS = { card: 'card-white', muted: 'muted-grey' };

describe('checkCardGround', () => {
  it('with a checked card that is not locked, gives the card ground, not the muted one', () => {
    const ground = checkCardGround({ muted: false, grounds: GROUNDS });

    expect(ground).toBe('card-white');
  });

  it('with a locked card, gives the muted ground', () => {
    const ground = checkCardGround({ muted: true, grounds: GROUNDS });

    expect(ground).toBe('muted-grey');
  });
});

describe('checkCardBright', () => {
  it('with an accent scale, gives the accent main step for the bar', () => {
    const bright = checkCardBright({ primary: { '400': 'primary-400', '500': 'primary-500' }, accent: { '500': 'accent-500' } });

    expect(bright).toBe('accent-500');
  });

  it('with no accent scale, falls back to the light primary step', () => {
    const bright = checkCardBright({ primary: { '400': 'primary-400', '500': 'primary-500' } });

    expect(bright).toBe('primary-400');
  });
});
