import { fireEvent, render, screen } from '@testing-library/react';

import { UiProvider, type FeedbackTheme } from '@dloizides/ui-feedback';

import { ThemedTextInput, type ThemedTextInputProps } from './ThemedTextInput';

const BORDER = 'rgba(192,192,192,1.00)';
const PRIMARY = 'rgba(0,0,170,1.00)';
const ERROR = 'rgba(170,0,0,1.00)';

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

function renderInput(props: ThemedTextInputProps = {}): HTMLElement {
  render(
    <UiProvider theme={theme} t={(key) => key}>
      <ThemedTextInput testID="input" {...props} />
    </UiProvider>,
  );
  return screen.getByTestId('input');
}

describe('ThemedTextInput', () => {
  it('at rest, draws the theme border on the elevated surface', () => {
    const input = renderInput();

    const look = [input.style.borderTopColor, input.style.backgroundColor];

    expect(look).toEqual([BORDER, 'rgb(250, 250, 250)']);
  });

  it('on focus, switches the border to the theme primary and calls the caller onFocus once', () => {
    const onFocus = jest.fn();
    const input = renderInput({ onFocus });

    fireEvent.focus(input);

    expect([input.style.borderTopColor, onFocus.mock.calls.length]).toEqual([PRIMARY, 1]);
  });

  it('on blur after focus, returns the border to rest and calls the caller onBlur once', () => {
    const onBlur = jest.fn();
    const input = renderInput({ onBlur });
    fireEvent.focus(input);

    fireEvent.blur(input);

    expect([input.style.borderTopColor, onBlur.mock.calls.length]).toEqual([BORDER, 1]);
  });

  it('with hasError and focus, keeps the error border and marks the field invalid', () => {
    const input = renderInput({ hasError: true });

    fireEvent.focus(input);

    expect([input.style.borderTopColor, input.getAttribute('aria-invalid')]).toEqual([ERROR, 'true']);
  });

  it('with describedById and requiredField, links the description and marks the field required', () => {
    const props = { describedById: 'hint-1', requiredField: true };

    const input = renderInput(props);

    expect([input.getAttribute('aria-describedby'), input.getAttribute('aria-required')]).toEqual(['hint-1', 'true']);
  });

  it('with a caller style that sets a border colour, keeps the theme border but takes the caller padding', () => {
    const style = { borderColor: '#00ff00', paddingLeft: 30 };

    const input = renderInput({ style });

    expect([input.style.borderTopColor, input.style.paddingLeft]).toEqual([BORDER, '30px']);
  });

  it('when typed into, sends the new text to onChangeText', () => {
    const onChangeText = jest.fn();
    const input = renderInput({ onChangeText, value: '' });

    fireEvent.change(input, { target: { value: 'abc' } });

    expect(onChangeText).toHaveBeenCalledWith('abc');
  });
});
