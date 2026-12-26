import { useState } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { DateField } from './DateField';
import { DateTimeField } from './DateTimeField';
import { DatePickerProvider } from '../DatePicker/hooks/useDatePickerConfig';
import { DateRangeControl } from '../DateRangeControl/DateRangeControl';

import type { DateFieldProps } from './types';

const INVALID_DATE = 'Not a date';
const FIELDS = [
  { name: 'DateField', Component: DateField, stored: '2026-05-22', broken: '22/05/202', other: '2026-06-01', otherShown: 'Mon 1 Jun 2026' },
  { name: 'DateTimeField', Component: DateTimeField, stored: '2026-05-22T10:00', broken: '0202-05-22T10:00', other: '2026-06-01T10:00', otherShown: '2026-06-01T10:00' },
];

interface FormProps {
  Component: React.ComponentType<DateFieldProps>;
  value: string;
  formKey?: string;
  shown?: boolean;
  onIncompleteChange: jest.Mock;
}

function Form({ Component, value, formKey = 'a', shown = true, onIncompleteChange }: FormProps): React.ReactElement {
  return (
    <DatePickerProvider labels={{ invalidDate: INVALID_DATE }} locale="en-GB" today="2026-05-16">
      {shown ? <Component key={formKey} accessibilityHint="Pick" label="Day" testID="day" value={value} onChange={jest.fn()} onIncompleteChange={onIncompleteChange} /> : null}
    </DatePickerProvider>
  );
}

function day(): HTMLInputElement {
  return screen.getByTestId<HTMLInputElement>('day');
}

function type(input: HTMLInputElement, value: string): void {
  fireEvent.change(input, { target: { value } });
}

function alertText(): string | undefined {
  return screen.queryByRole('alert')?.textContent ?? undefined;
}

describe.each(FIELDS)('$name holding an unfinished date', ({ Component, stored, broken, other, otherShown }) => {
  function renderBroken(value = stored): { flag: jest.Mock; rerender: (props: Partial<FormProps>) => void } {
    const flag = jest.fn();
    const props = { Component, value, onIncompleteChange: flag };
    const view = render(<Form {...props} />);
    type(day(), broken);
    fireEvent.blur(day());
    return { flag, rerender: (next) => view.rerender(<Form {...props} {...next} />) };
  }

  it.each([['a stored date', stored], ['no date', '']])('when left with %s behind it, keeps the refused text beside the error', (_name, value) => {
    renderBroken(value);

    expect([day().value, alertText()]).toEqual([broken, INVALID_DATE]);
  });

  it('when removed from the form, releases the flag', () => {
    const { flag, rerender } = renderBroken();

    rerender({ shown: false });

    expect(flag.mock.calls).toEqual([[true], [false]]);
  });

  it('when the form is reset with a new key, releases the flag and shows the stored date without an error', () => {
    const { flag, rerender } = renderBroken('');

    rerender({ formKey: 'b' });

    expect([flag.mock.calls, day().value, alertText()]).toEqual([[[true], [false]], '', undefined]);
  });

  it('when the value changes from outside, releases the flag and shows the new date without an error', () => {
    const { flag, rerender } = renderBroken();

    rerender({ value: other });

    expect([flag.mock.calls, day().value, alertText()]).toEqual([[[true], [false]], otherShown, undefined]);
  });
});

describe('DateField with a two-digit year', () => {
  function StatefulForm({ onStored, onSubmitted }: { onStored: jest.Mock; onSubmitted: jest.Mock }): React.ReactElement {
    const [value, setValue] = useState('');
    const store = (next: string): void => {
      onStored(next);
      setValue(next);
    };
    return (
      <DatePickerProvider labels={{ invalidDate: INVALID_DATE }} locale="en-GB" today="2026-05-16">
        <DateField accessibilityHint="Pick" label="Day" testID="day" value={value} onChange={store} onSubmit={() => onSubmitted(value)} />
      </DatePickerProvider>
    );
  }

  function renderStateful(): { onStored: jest.Mock; onSubmitted: jest.Mock } {
    const spies = { onStored: jest.fn(), onSubmitted: jest.fn() };
    render(<StatefulForm {...spies} />);
    return spies;
  }

  it('while typing passes nothing on; when left, passes on the year 2027', () => {
    const { onStored } = renderStateful();

    type(day(), '12/06/27');
    const whileTyping = onStored.mock.calls.length;
    fireEvent.blur(day());

    expect([whileTyping, onStored.mock.calls, day().value, alertText()]).toEqual([0, [['2027-06-12']], 'Sat 12 Jun 2027', undefined]);
  });

  it('on Enter, submits once with the year 2027 already stored', () => {
    const { onStored, onSubmitted } = renderStateful();

    type(day(), '12/06/27');
    fireEvent.keyDown(day(), { key: 'Enter' });

    expect([onStored.mock.calls, onSubmitted.mock.calls]).toEqual([[['2027-06-12']], [['2027-06-12']]]);
  });

  it.each(['12/06/202', '12/06/0202', '12/06/7', '12/06/12027'])('when left with %s, refuses it', (text) => {
    const { onStored } = renderStateful();

    type(day(), text);
    fireEvent.blur(day());

    expect([onStored.mock.calls, day().value, alertText()]).toEqual([[], text, INVALID_DATE]);
  });
});

describe('DateField with the calendar', () => {
  it('when the stored day is picked again after a broken year, clears the error and the flag', async () => {
    const flag = jest.fn();
    render(<Form Component={DateField} value="2026-05-22" onIncompleteChange={flag} />);
    type(day(), '22/05/202');
    fireEvent.blur(day());

    fireEvent.click(screen.getByTestId('day-calendar'));
    fireEvent.click(await screen.findByTestId('day-picker-set'));

    expect([flag.mock.lastCall, day().value, alertText()]).toEqual([[false], 'Fri 22 May 2026', undefined]);
  });
});

describe('DateTimeField with a date-only max', () => {
  it.each([['2027-12-31T23:30', 1], ['2028-01-01T00:00', 0]])('with %s against 2027-12-31, passes on %d value', (text, passed) => {
    const onChange = jest.fn();
    render(<DateTimeField accessibilityHint="Pick" label="Day" max="2027-12-31" testID="day" value="" onChange={onChange} />);

    type(day(), text);

    expect(onChange).toHaveBeenCalledTimes(passed);
  });
});

describe('DateRangeControl with a two-digit year', () => {
  it('when an end is left, passes on the year 2027; with a broken year, keeps the text beside the error', () => {
    const onChange = jest.fn();
    render(<DateRangeControl fromLabel="From" testID="range" toLabel="To" value={{ from: '2026-11-01', to: '' }} onChange={onChange} />);
    const to = screen.getByTestId<HTMLInputElement>('range-to');

    type(to, '20/11/27');
    fireEvent.blur(to);
    type(to, '20/11/202');
    fireEvent.blur(to);

    expect([onChange.mock.calls, to.value, alertText()]).toEqual([[[{ from: '2026-11-01', to: '2027-11-20' }]], '20/11/202', 'Enter a real date']);
  });
});
