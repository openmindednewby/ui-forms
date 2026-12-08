import { fireEvent, render, screen } from '@testing-library/react';

import { StepChip } from './StepChip';
import { StepChipState } from './StepChipState';
import { resolveStepChipTone, themeStepChipTones } from './stepChipTones';

const THEME = {
  colors: { background: 'bg', surface: 'surface', surfaceElevated: 'raised', text: 'text', textSecondary: 'sub', border: 'line' },
  palette: { primary: { '50': 'p50', '500': 'p500', '700': 'p700' } },
  semantic: { error: { '500': 'e500' } },
};

const renderChip = (state: StepChipState, onPress = jest.fn()): jest.Mock => {
  render(<StepChip accessibilityHint="Opens it" accessibilityLabel="Look" badge="1" label="Look" state={state} testID="chip" onPress={onPress} />);
  return onPress;
};

describe('StepChip', () => {
  it('when pressed, calls onPress once', () => {
    const onPress = renderChip(StepChipState.Todo);

    fireEvent.click(screen.getByTestId('chip'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('with a done state, shows a tick instead of the badge', () => {
    renderChip(StepChipState.Done);

    const text = screen.getByTestId('chip').textContent;

    expect(text).toBe('✓Look');
  });

  it('with a todo state, shows the badge and a plus mark', () => {
    renderChip(StepChipState.Todo);

    const text = screen.getByTestId('chip').textContent;

    expect(text).toBe('1Look+');
  });
});

describe('themeStepChipTones', () => {
  it('with a full primary scale, outlines todo in the deep step and inverts current', () => {
    const tones = themeStepChipTones(THEME);

    const picked = { todo: tones[StepChipState.Todo], current: tones[StepChipState.Current], done: tones[StepChipState.Done] };

    expect(picked).toEqual({
      todo: { fill: 'surface', ink: 'p700', border: 'p700', badgeFill: 'p50', badgeInk: 'p700' },
      current: { fill: 'text', ink: 'surface', border: 'text', badgeFill: 'surface', badgeInk: 'text' },
      done: { fill: 'p50', ink: 'p700', border: 'transparent', badgeFill: 'p700', badgeInk: 'surface' },
    });
  });

  it('with only the 500 step, falls back to 500 and the raised surface', () => {
    const theme = { ...THEME, palette: { primary: { '500': 'p500' } } };

    const tone = themeStepChipTones(theme)[StepChipState.Todo];

    expect(tone).toEqual({ fill: 'surface', ink: 'p500', border: 'p500', badgeFill: 'raised', badgeInk: 'p500' });
  });
});

describe('resolveStepChipTone', () => {
  it('with caller tones, returns the caller tone over the theme', () => {
    const own = { fill: 'f', ink: 'i', border: 'b', badgeFill: 'bf', badgeInk: 'bi' };
    const tones = { [StepChipState.Todo]: own, [StepChipState.Current]: own, [StepChipState.Done]: own };

    const tone = resolveStepChipTone(THEME, StepChipState.Done, tones);

    expect(tone).toBe(own);
  });
});
