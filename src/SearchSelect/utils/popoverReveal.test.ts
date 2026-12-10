import { revealStyle } from './popoverReveal';

describe('revealStyle', () => {
  it('with the panel not yet measured, hides the panel and its pointer events', () => {
    const style = revealStyle(false);

    expect(style).toEqual({ opacity: 0, pointerEvents: 'none' });
  });

  it('with the panel measured, adds no hiding style', () => {
    const style = revealStyle(true);

    expect(style).toBeNull();
  });
});
