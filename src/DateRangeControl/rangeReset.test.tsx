import { useState } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { DateRangeControl } from './DateRangeControl';

import type { DateRangeValue } from '../controls/controlTypes';

const CLEARED = { from: '', to: '' };

function byId(id: string): HTMLInputElement {
  return screen.getByTestId<HTMLInputElement>(id);
}

function type(id: string, value: string): void {
  fireEvent.change(byId(id), { target: { value } });
}

function Range({ start, onSent, onSubmitted = jest.fn() }: { start: DateRangeValue; onSent: jest.Mock; onSubmitted?: jest.Mock }): React.ReactElement {
  const [value, setValue] = useState(start);
  const store = (next: DateRangeValue): void => {
    onSent(next);
    setValue(next);
  };
  return (
    <>
      <DateRangeControl fromLabel="From" testID="range" toLabel="To" value={value} onChange={store} onSubmit={() => onSubmitted(value)} />
      <button type="button" onClick={() => setValue(CLEARED)}>clear</button>
    </>
  );
}

describe('DateRangeControl reset by its form', () => {
  it.each([
    ['the start', 'range-from', '01/12/2026', { from: '', to: '2026-11-20' }],
    ['the end', 'range-to', '01/10/2026', { from: '2026-11-01', to: '' }],
  ])('when the parent clears the range while %s is refused, passes nothing on and empties both ends', (_end, id, refused, start) => {
    const onSent = jest.fn();
    render(<Range start={start} onSent={onSent} />);
    type(id, refused);
    fireEvent.blur(byId(id));

    fireEvent.click(screen.getByText('clear'));

    expect([onSent.mock.calls, byId('range-from').value, byId('range-to').value, screen.queryByRole('alert')]).toEqual([[], '', '', null]);
  });

  it('when the parent goes back to a range it was sent before, still treats it as a reset', () => {
    const onSent = jest.fn();
    render(<Range start={CLEARED} onSent={onSent} />);
    type('range-from', '01/12/2026');
    type('range-from', '');
    type('range-to', '20/11/2026');
    fireEvent.click(screen.getByText('clear'));
    type('range-to', '20/11/2026');
    type('range-from', '01/12/2026');
    fireEvent.blur(byId('range-from'));
    onSent.mockClear();

    fireEvent.click(screen.getByText('clear'));

    expect([onSent.mock.calls, byId('range-from').value]).toEqual([[], '']);
  });

  it.each([['blur', '20/12/2026'], ['Enter', '20/12/2026'], ['Enter', '20/12/26']])('when the end is moved so the refused start is allowed, then %s with %s, passes the start on once', (leave, end) => {
    const onSent = jest.fn();
    render(<Range start={{ from: '2026-11-01', to: '2026-11-20' }} onSent={onSent} />);
    type('range-from', '01/12/2026');
    fireEvent.blur(byId('range-from'));

    type('range-to', end);
    if (leave === 'Enter') fireEvent.keyDown(byId('range-to'), { key: 'Enter' });
    else fireEvent.blur(byId('range-to'));

    expect(onSent.mock.calls).toEqual([[{ from: '2026-11-01', to: '2026-12-20' }], [{ from: '2026-12-01', to: '2026-12-20' }]]);
  });
});
