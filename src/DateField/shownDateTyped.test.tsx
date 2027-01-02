import { fireEvent, render, screen } from '@testing-library/react';

import { DateField } from './DateField';
import { DatePickerProvider } from '../DatePicker/hooks/useDatePickerConfig';

const LABELS = { invalidDate: 'Enter a real date', outOfRange: 'Outside the window' };

function typeDay(text: string): jest.Mock {
  const onChange = jest.fn();
  render(
    <DatePickerProvider labels={LABELS} locale="en-GB" today="2027-01-02">
      <DateField accessibilityHint="Pick" label="Start" max="2027-01-02" min="2027-01-01" testID="day" value="2027-01-02" onChange={onChange} />
    </DatePickerProvider>,
  );
  const input = screen.getByTestId('day');
  fireEvent.focus(input);
  fireEvent.change(input, { target: { value: text } });
  fireEvent.blur(input);
  return onChange;
}

describe('DateField with a date typed in the form it shows', () => {
  it.each(['15 Dec 2026', 'Tue 15 Dec 2026', '15/12/2026'])('with "%s" before the first allowed day, names the range and emits nothing', (text) => {
    const onChange = typeDay(text);

    expect(screen.getByText(LABELS.outOfRange)).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('with an allowed day, emits it', () => {
    const onChange = typeDay('Fri 1 Jan 2027');

    expect(onChange).toHaveBeenCalledWith('2027-01-01');
  });

  it('with a weekday of another day, asks for a real date and emits nothing', () => {
    const onChange = typeDay('Mon 1 Jan 2027');

    expect(screen.getByText(LABELS.invalidDate)).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
  });
});
