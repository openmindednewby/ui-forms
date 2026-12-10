import { render, screen } from '@testing-library/react';

import { ChoiceCards, choiceCardEdge, type ChoiceCardOption } from './ChoiceCards';

const CAUTION = 'rgb(180, 83, 9)';
const COLORS = { strong: 'rgb(10, 122, 172)', bright: 'rgb(56, 189, 248)', rest: 'rgb(213, 220, 230)' };
const OPTIONS: ReadonlyArray<ChoiceCardOption<'link' | 'upload'>> = [
  { value: 'link', title: 'By link', line: 'On their phone.', accessibilityHint: 'Starts by link' },
  { value: 'upload', title: 'By upload', line: 'You upload.', accessibilityHint: 'Starts by upload' },
];

describe('choiceCardEdge', () => {
  it('with the bar mark on the chosen card, draws a 4 px bright bar inside the left edge and a strong border', () => {
    const edge = choiceCardEdge({ on: true, mark: 'bar', caution: undefined, colors: COLORS });

    expect(edge).toEqual({ borderColor: COLORS.strong, boxShadow: `inset 4px 0 0 ${COLORS.bright}` });
  });

  it('with a chosen caution card, keeps the caution border and rings it in the strong colour', () => {
    const edge = choiceCardEdge({ on: true, mark: 'ring', caution: CAUTION, colors: COLORS });

    expect(edge).toEqual({ borderColor: CAUTION, boxShadow: `inset 0 0 0 2px ${COLORS.strong}` });
  });

  it('with an unchosen card, draws only its resting border and no mark', () => {
    const edge = choiceCardEdge({ on: false, mark: 'bar', caution: undefined, colors: COLORS });

    expect(edge).toEqual({ borderColor: COLORS.rest });
  });
});

describe('ChoiceCards selectedMark', () => {
  it('with the bar mark, pads every card 14 px at the sides so the chosen card does not move', () => {
    render(<ChoiceCards accessibilityLabel="How to start" density="compact" options={OPTIONS} selectedMark="bar" testID="mode" value="link" onChange={jest.fn()} />);

    const sides = ['link', 'upload'].map((value) => getComputedStyle(screen.getByTestId(`mode-${value}`)).paddingLeft);

    expect(sides).toEqual(['14px', '14px']);
  });
});
