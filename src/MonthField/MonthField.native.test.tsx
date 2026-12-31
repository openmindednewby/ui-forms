import { fireEvent, render, screen } from '@testing-library/react';

import { MonthField } from './MonthField';

jest.mock('react-native', () => {
  const actual = jest.requireActual<{ Platform: Record<string, unknown> }>('react-native');
  return { ...actual, Platform: { ...actual.Platform, OS: 'ios' } };
});

describe('MonthField off the web', () => {
  it('with a month typed, passes on only a complete month inside the bounds', () => {
    const onChange = jest.fn();
    render(<MonthField accessibilityHint="Type it" label="Month" min="2026-11" placeholder="Pick" testID="m" value="" onChange={onChange} />);
    const input = screen.getByTestId('m');

    ['2026-1', '2026-10', '2026-12'].forEach((value) => { fireEvent.change(input, { target: { value } }); });

    expect(onChange.mock.calls).toEqual([['2026-12']]);
  });

  it('with an unfinished month left, shows the error', () => {
    render(<MonthField accessibilityHint="Type it" label="Month" placeholder="Pick" testID="m" value="2026-12" onChange={jest.fn()} />);
    const input = screen.getByTestId('m');

    fireEvent.change(input, { target: { value: '2026-1' } });
    fireEvent.blur(input);

    expect(screen.getByRole('alert').textContent).toBe('Enter a real month');
  });

  it('with a refused month on screen, drops its error when the parent sets a month', () => {
    const field = (value: string): React.ReactElement => <MonthField accessibilityHint="Type it" label="Month" placeholder="Pick" testID="m" value={value} onChange={jest.fn()} />;
    const view = render(field('2026-12'));
    fireEvent.change(screen.getByTestId('m'), { target: { value: '2026-1' } });
    fireEvent.blur(screen.getByTestId('m'));

    view.rerender(field('2027-03'));

    expect(screen.getByTestId<HTMLInputElement>('m').value).toBe('2027-03');
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
