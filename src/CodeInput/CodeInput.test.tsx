import { act, fireEvent, render, screen } from '@testing-library/react';

import { UiProvider, type FeedbackTheme } from '@dloizides/ui-feedback';

import { CodeInput, type CodeInputProps } from './CodeInput';

const theme: FeedbackTheme = {
  colors: {
    background: '#ffffff',
    surface: '#f0f0f0',
    surfaceElevated: '#fafafa',
    text: '#101010',
    textSecondary: '#505050',
    border: '#c0c0c0',
  },
  palette: { primary: { '500': '#0000aa' } },
  semantic: { error: { '500': '#aa0000' } },
};

const digitLabel = (position: number, length: number): string => `digit ${position} of ${length}`;

function renderCode(props: Partial<CodeInputProps> = {}): jest.Mock {
  const onComplete = jest.fn();
  render(
    <UiProvider theme={theme} t={(key) => key}>
      <CodeInput accessibilityHint="hint" accessibilityLabel="code" digitLabel={digitLabel} testID="code" onComplete={onComplete} {...props} />
    </UiProvider>,
  );
  return onComplete;
}

const box = (index: number): HTMLInputElement => screen.getByTestId(`code-digit-${index}`) as HTMLInputElement;

function typeInto(index: number, text: string): void {
  act(() => {
    fireEvent.change(box(index), { target: { value: text } });
  });
}

function boxValues(count: number): string {
  return Array.from({ length: count }, (_, i) => box(i).value).join('');
}

describe('CodeInput', () => {
  it('with no length, renders six boxes', () => {
    renderCode();

    const boxes = screen.getAllByTestId(/^code-digit-\d$/);

    expect(boxes).toHaveLength(6);
  });

  it('typing a digit, moves focus to the next box', () => {
    renderCode();

    typeInto(0, '4');

    expect(document.activeElement).toBe(box(1));
  });

  it('a non-digit key, is ignored and focus stays', () => {
    renderCode();
    box(0).focus();

    typeInto(0, 'a');

    expect([box(0).value, document.activeElement]).toEqual(['', box(0)]);
  });

  it('Backspace in an empty box, clears and focuses the previous box', () => {
    renderCode();
    typeInto(0, '1');
    typeInto(1, '2');

    act(() => {
      fireEvent.keyDown(box(2), { key: 'Backspace' });
    });

    expect([boxValues(3), document.activeElement]).toEqual(['1', box(1)]);
  });

  it('filling every box, calls onComplete once with the code', () => {
    const onComplete = renderCode();
    '123456'.split('').forEach((digit, index) => typeInto(index, digit));

    typeInto(5, '6');

    expect(onComplete.mock.calls).toEqual([['123456']]);
  });

  it('pasting a code with spaces and dashes, fills all boxes and completes', () => {
    const onComplete = renderCode();

    typeInto(0, '12 3-4 56');

    expect([boxValues(6), onComplete.mock.calls]).toEqual(['123456', [['123456']]]);
  });

  it('pasting into a middle box a shorter run, fills from that box', () => {
    renderCode();

    typeInto(2, '7-8');

    expect(boxValues(6)).toBe('78');
  });

  it('typing over a filled box, keeps the new digit only', () => {
    renderCode();
    typeInto(0, '1');

    typeInto(0, '19');

    expect(box(0).value).toBe('9');
  });

  it('the first box, offers one-time-code autofill on a numeric keyboard', () => {
    renderCode();

    const first = box(0);

    expect([first.getAttribute('autocomplete'), first.getAttribute('inputmode')]).toEqual(['one-time-code', 'numeric']);
  });

  it('disabled, makes every box read only', () => {
    renderCode({ disabled: true, length: 4 });

    const readOnly = Array.from({ length: 4 }, (_, i) => box(i).readOnly);

    expect(readOnly).toEqual([true, true, true, true]);
  });

  it('with error, marks every box invalid', () => {
    renderCode({ error: true, length: 4 });

    const invalid = Array.from({ length: 4 }, (_, i) => box(i).getAttribute('aria-invalid'));

    expect(invalid).toEqual(['true', 'true', 'true', 'true']);
  });

  it('each box, is labelled by its position inside the labelled group', () => {
    renderCode({ length: 4 });

    const third = box(2);

    expect([third.getAttribute('aria-label'), screen.getByTestId('code').getAttribute('aria-label')]).toEqual(['digit 3 of 4', 'code']);
  });
});
