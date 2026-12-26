import type { ComponentType } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { DateField } from './DateField';
import { DateTimeField } from './DateTimeField';
import { DatePickerProvider } from '../DatePicker/hooks/useDatePickerConfig';
import { DateRangeControl } from '../DateRangeControl/DateRangeControl';

import type { DateFieldProps } from './types';

const TEST_ID = 'day';
const INVALID_DATE = 'Not a date';
const OUT_OF_RANGE = 'Outside the window';
const LABELS = { invalidDate: INVALID_DATE, outOfRange: OUT_OF_RANGE };

interface Rendered {
  input: HTMLInputElement;
  onChange: jest.Mock;
  onIncompleteChange: jest.Mock;
  onSubmit: jest.Mock;
}

function renderField(Component: ComponentType<DateFieldProps>, props: Partial<DateFieldProps> = {}): Rendered {
  const spies = { onChange: jest.fn(), onIncompleteChange: jest.fn(), onSubmit: jest.fn() };
  render(
    <DatePickerProvider labels={LABELS} locale="en-GB" today="2026-11-16">
      <Component accessibilityHint="Pick the day" label="Day" testID={TEST_ID} value="" {...spies} {...props} />
    </DatePickerProvider>,
  );
  return { input: screen.getByTestId<HTMLInputElement>(TEST_ID), ...spies };
}

function type(input: HTMLInputElement, value: string): void {
  fireEvent.change(input, { target: { value } });
}

function markBadInput(input: HTMLInputElement, badInput: boolean): void {
  Object.defineProperty(input, 'validity', { configurable: true, value: { badInput } });
}

function alertText(): string | undefined {
  return screen.queryByRole('alert')?.textContent ?? undefined;
}

describe('DateField with an unfinished year', () => {
  it('with a digit of the year deleted, passes nothing on and shows the error when left', () => {
    const { input, onChange, onIncompleteChange } = renderField(DateField, { value: '2027-03-20' });
    fireEvent.keyDown(input, { key: 'Backspace' });

    type(input, '20/03/202');
    fireEvent.blur(input);

    expect([onChange.mock.calls, alertText(), onIncompleteChange.mock.lastCall]).toEqual([[], INVALID_DATE, [true]]);
  });

  it('with 2027 typed digit by digit, passes the date on only when the year is complete', () => {
    const { input, onChange, onIncompleteChange } = renderField(DateField);

    ['20/03/2', '20/03/20', '20/03/202', '20/03/2027'].forEach((text) => type(input, text));

    expect([onChange.mock.calls, onIncompleteChange.mock.lastCall]).toEqual([[['2027-03-20']], [false]]);
  });

  it('when cleared completely, passes on an empty value', () => {
    const { input, onChange, onIncompleteChange } = renderField(DateField, { value: '2027-03-20' });

    type(input, '20/03/202');
    type(input, '');

    expect([onChange.mock.calls, onIncompleteChange.mock.lastCall]).toEqual([[['']], [false]]);
  });

  it.each(['0202-03-20', '0002-03-20', '20/03/0202', '20/03/27'])('with %s, passes nothing on', (text) => {
    const { input, onChange } = renderField(DateField);

    type(input, text);

    expect(onChange).not.toHaveBeenCalled();
  });

  it('with a birth date in 1931, passes it on', () => {
    const { input, onChange } = renderField(DateField);

    type(input, '05/02/1931');

    expect(onChange).toHaveBeenCalledWith('1931-02-05');
  });

  it('with a date after max, says it is not passed on', () => {
    const { input, onChange, onIncompleteChange } = renderField(DateField, { max: '2026-12-31' });

    type(input, '05/02/2027');

    expect([onChange.mock.calls, onIncompleteChange.mock.lastCall]).toEqual([[], [true]]);
  });
});

describe('DateTimeField with an unfinished date', () => {
  it('with 2027 typed digit by digit, keeps the text and passes on only the complete year', () => {
    const { input, onChange } = renderField(DateTimeField, { value: '' });

    const shown = ['0002', '0020', '0202'].map((year) => {
      type(input, `${year}-03-20T10:00`);
      return input.value;
    });
    type(input, '2027-03-20T10:00');

    expect([shown, onChange.mock.calls]).toEqual([['0002-03-20T10:00', '0020-03-20T10:00', '0202-03-20T10:00'], [['2027-03-20T10:00']]]);
  });

  it('with an unfinished year, shows the error when left and Enter does not submit', () => {
    const { input, onSubmit, onIncompleteChange } = renderField(DateTimeField, { value: '2027-03-20T10:00' });

    type(input, '0202-03-20T10:00');
    fireEvent.keyDown(input, { key: 'Enter' });
    fireEvent.blur(input);

    expect([onSubmit.mock.calls.length, alertText(), onIncompleteChange.mock.lastCall]).toEqual([0, INVALID_DATE, [true]]);
  });

  it('with a part missing, passes nothing on; with every part cleared, passes on an empty value', () => {
    const { input, onChange } = renderField(DateTimeField, { value: '2027-03-20T10:00' });

    markBadInput(input, true);
    type(input, '');
    fireEvent.blur(input);
    const whilePartial = [onChange.mock.calls.length, alertText()];
    markBadInput(input, false);
    fireEvent.keyUp(input, { key: 'Backspace' });

    expect([whilePartial, onChange.mock.calls, alertText()]).toEqual([[0, INVALID_DATE], [['']], undefined]);
  });

  it('with only a day typed into an empty field, shows the error when left', () => {
    const { input, onIncompleteChange } = renderField(DateTimeField);

    markBadInput(input, true);
    fireEvent.blur(input);

    expect([alertText(), onIncompleteChange.mock.lastCall]).toEqual([INVALID_DATE, [true]]);
  });

  it('with a date before min, passes nothing on and names the range', () => {
    const { input, onChange } = renderField(DateTimeField, { min: '2027-01-01T00:00' });

    type(input, '2026-03-20T10:00');
    fireEvent.blur(input);

    expect([onChange.mock.calls, alertText()]).toEqual([[], OUT_OF_RANGE]);
  });
});

describe('DateRangeControl with an unfinished year', () => {
  it('with a digit of the end year deleted, passes nothing on', () => {
    const onChange = jest.fn();
    render(<DateRangeControl fromLabel="From" testID="range" toLabel="To" value={{ from: '2026-11-01', to: '2026-11-20' }} onChange={onChange} />);

    type(screen.getByTestId<HTMLInputElement>('range-to'), '20/11/20');

    expect(onChange).not.toHaveBeenCalled();
  });
});
