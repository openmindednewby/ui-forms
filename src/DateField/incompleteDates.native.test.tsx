import { fireEvent, render, screen } from '@testing-library/react';

import { DateField } from './DateField';
import { DateTimeField } from './DateTimeField';

jest.mock('react-native', () => {
  const actual = jest.requireActual<{ Platform: Record<string, unknown> }>('react-native');
  return { ...actual, Platform: { ...actual.Platform, OS: 'ios' } };
});

describe.each([
  { name: 'DateField', Component: DateField, partial: ['202', '202-03-20', '0202-03-20'], complete: '2027-03-20' },
  { name: 'DateTimeField', Component: DateTimeField, partial: ['2027-03-20', '0202-03-20T10:00', '2027-03-20T10'], complete: '2027-03-20T10:00' },
])('$name off the web', ({ Component, partial, complete }) => {
  it('passes on only the complete date and keeps the text on screen', () => {
    const onChange = jest.fn();
    render(<Component accessibilityHint="Pick" label="Day" testID="day" value="" onChange={onChange} />);
    const input = screen.getByTestId<HTMLInputElement>('day');

    const shown = partial.map((value) => {
      fireEvent.change(input, { target: { value } });
      return input.value;
    });
    fireEvent.change(input, { target: { value: complete } });

    expect([shown, onChange.mock.calls]).toEqual([partial, [[complete]]]);
  });

  it('with an unfinished date, shows the error when left; when emptied, passes on an empty value', () => {
    const onChange = jest.fn();
    render(<Component accessibilityHint="Pick" label="Day" testID="day" value={complete} onChange={onChange} />);
    const input = screen.getByTestId('day');

    fireEvent.change(input, { target: { value: partial[1] } });
    fireEvent.blur(input);
    const error = screen.queryByRole('alert')?.textContent;
    fireEvent.change(input, { target: { value: '' } });

    expect([error, onChange.mock.calls]).toEqual(['Enter a real date', [['']]]);
  });
});
