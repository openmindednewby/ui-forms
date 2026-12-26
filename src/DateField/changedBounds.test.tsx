import { useState } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { DateField } from './DateField';
import { DateInput } from './DateInput';
import { DateTimeField } from './DateTimeField';
import { DatePickerProvider } from '../DatePicker/hooks/useDatePickerConfig';
import { DateRangeControl } from '../DateRangeControl/DateRangeControl';
import { Field } from '../Field/Field';

import type { DateFieldProps } from './types';
import type { DateRangeValue } from '../controls/controlTypes';

const INVALID_DATE = 'Not a date';
const LABELS = { invalidDate: INVALID_DATE, outOfRange: 'Outside the window' };

function byId(id: string): HTMLInputElement {
  return screen.getByTestId<HTMLInputElement>(id);
}

function type(id: string, value: string): void {
  fireEvent.change(byId(id), { target: { value } });
}

function alertText(): string | undefined {
  return screen.queryByRole('alert')?.textContent ?? undefined;
}

describe('DateRangeControl when the bounds change while text is refused', () => {
  function Range({ onSubmitted }: { onSubmitted: jest.Mock }): React.ReactElement {
    const [value, setValue] = useState<DateRangeValue>({ from: '2026-11-01', to: '2026-11-20' });
    return <DateRangeControl fromLabel="From" testID="range" toLabel="To" value={value} onChange={setValue} onSubmit={() => onSubmitted(value)} />;
  }

  it.each([['20/12/2026'], ['20/12/26']])('with the start refused and the end moved to %s, Enter submits once with the dates on screen', (end) => {
    const onSubmitted = jest.fn();
    render(<Range onSubmitted={onSubmitted} />);
    type('range-from', '01/12/2026');
    fireEvent.blur(byId('range-from'));

    type('range-to', end);
    fireEvent.keyDown(byId('range-to'), { key: 'Enter' });

    expect([onSubmitted.mock.calls, byId('range-from').value, alertText()]).toEqual([[[{ from: '2026-12-01', to: '2026-12-20' }]], '1 Dec 2026', undefined]);
  });

  it('with the start refused and the end moved, leaving the start again keeps the date on screen', () => {
    render(<Range onSubmitted={jest.fn()} />);
    type('range-from', '01/12/2026');
    fireEvent.blur(byId('range-from'));

    type('range-to', '20/12/2026');
    fireEvent.blur(byId('range-from'));

    expect([byId('range-from').value, alertText()]).toEqual(['1 Dec 2026', undefined]);
  });
});

describe.each([
  { name: 'DateField', Component: DateField, stored: '2026-11-01', refused: '01/12/2026', wire: '2026-12-01', shown: 'Tue 1 Dec 2026' },
  { name: 'DateTimeField', Component: DateTimeField, stored: '2026-11-01T10:00', refused: '2026-12-01T10:00', wire: '2026-12-01T10:00', shown: '2026-12-01T10:00' },
])('$name when the bounds change while text is refused', ({ Component, stored, refused, wire, shown }) => {
  function Form({ max, onFlag, onSubmitted }: { max: string; onFlag: jest.Mock; onSubmitted: jest.Mock }): React.ReactElement {
    const [value, setValue] = useState(stored);
    const props: DateFieldProps = { accessibilityHint: 'Pick', label: 'Day', max, testID: 'day', value, onChange: setValue, onIncompleteChange: onFlag, onSubmit: () => onSubmitted(value) };
    return <DatePickerProvider labels={LABELS} locale="en-GB" today="2026-11-16"><Component {...props} /></DatePickerProvider>;
  }

  it('with a later max that allows it, stores it, releases the flag and Enter submits it', () => {
    const spies = { onFlag: jest.fn(), onSubmitted: jest.fn() };
    const view = render(<Form max="2026-11-30" {...spies} />);
    type('day', refused);
    fireEvent.blur(byId('day'));
    const whileRefused = [byId('day').value, alertText()];

    view.rerender(<Form max="2026-12-31" {...spies} />);
    fireEvent.keyDown(byId('day'), { key: 'Enter' });

    expect([whileRefused, byId('day').value, alertText(), spies.onFlag.mock.calls, spies.onSubmitted.mock.calls]).toEqual([[refused, LABELS.outOfRange], shown, undefined, [[true], [false]], [[wire]]]);
  });
});

describe('DateTimeField with a part missing when the bounds change', () => {
  it('passes nothing on', () => {
    const onChange = jest.fn();
    const props = { accessibilityHint: 'Pick', label: 'Day', testID: 'day', value: '2026-11-01T10:00', onChange };
    const view = render(<DateTimeField {...props} max="2026-11-30" />);
    Object.defineProperty(byId('day'), 'validity', { configurable: true, value: { badInput: true } });
    type('day', '');

    view.rerender(<DateTimeField {...props} max="2026-12-31" />);

    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('DateInput with a refused date', () => {
  const fieldProps = { accessibilityHint: 'Pick', label: 'Day', testID: 'day', value: '', onChange: jest.fn() };

  it('by default, shows the error under the input and marks it invalid', () => {
    render(<Field label="Day">{(context) => <DateInput context={context} fieldProps={fieldProps} />}</Field>);

    type('day', '12/06/202');
    fireEvent.blur(byId('day'));

    const alert = screen.getByRole('alert');
    expect([alert.textContent, byId('day').getAttribute('aria-invalid'), byId('day').getAttribute('aria-describedby')?.includes(alert.id)]).toEqual(['Enter a real date', 'true', true]);
  });

  it('with onTypedError, hands the error to the caller and draws none itself', () => {
    const onTypedError = jest.fn();
    render(<Field label="Day">{(context) => <DateInput context={context} fieldProps={fieldProps} onTypedError={onTypedError} />}</Field>);

    type('day', '12/06/202');
    fireEvent.blur(byId('day'));
    type('day', '12/06/2027');

    expect([onTypedError.mock.calls.map(([message]) => message), alertText()]).toEqual([['Enter a real date', undefined], undefined]);
  });
});
