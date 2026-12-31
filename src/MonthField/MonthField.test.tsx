import React, { useState } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import { DatePickerProvider } from '../DatePicker/hooks/useDatePickerConfig';
import { MonthField } from './MonthField';

import type { MonthFieldProps } from './types';

const onChange = jest.fn();

const Harness = (overrides: Partial<MonthFieldProps>): React.ReactElement => {
  const [value, setValue] = useState(overrides.value ?? '');
  return (
    <DatePickerProvider locale="en-GB" today="2026-11-16">
      <MonthField accessibilityHint="Opens the months" label="Last month" placeholder="Pick a month" testID="last" {...overrides} value={value} onChange={(next) => { onChange(next); setValue(next); }} />
    </DatePickerProvider>
  );
};

const field = (): HTMLElement => screen.getByTestId('last');
const open = (): void => { fireEvent.click(field()); };
const month = (value: string): HTMLButtonElement => screen.getByTestId<HTMLButtonElement>(`last-picker-month-${value}`);

describe('MonthField', () => {
  beforeEach(() => { onChange.mockClear(); });

  it('with a stored month, shows it in words under its label', () => {
    render(<Harness value="2026-11" />);

    const named = screen.getByLabelText('Last month');

    expect(named).toBe(field());
    expect(named.textContent).toBe('November 2026');
  });

  it('with no month, shows the placeholder and opens on the month of today', () => {
    render(<Harness />);

    const shown = field().textContent;
    open();

    expect(shown).toBe('Pick a month');
    expect(document.activeElement).toBe(month('2026-11'));
  });

  it('with a month picked, passes on YYYY-MM, closes and gives focus back to the field', () => {
    jest.useFakeTimers();
    render(<Harness value="2026-11" />);
    open();

    fireEvent.click(month('2026-08'));
    act(() => { jest.runAllTimers(); });

    expect(onChange.mock.calls).toEqual([['2026-08']]);
    expect(screen.queryByTestId('last-picker')).toBeNull();
    expect(document.activeElement).toBe(field());
    jest.useRealTimers();
  });

  it('with an earliest and a latest month, blocks the months outside them', () => {
    render(<Harness max="2027-02" min="2026-11" value="2026-11" />);
    open();

    const early = month('2026-10').disabled;
    const first = month('2026-11').disabled;
    fireEvent.click(screen.getByTestId('last-picker-next'));
    const late = [month('2027-02').disabled, month('2027-03').disabled];

    expect([early, first, late]).toEqual([true, false, [false, true]]);
  });

  it('with only the keyboard, moves to the next year and picks with Enter', () => {
    render(<Harness value="2026-12" />);
    fireEvent.keyDown(field(), { key: 'ArrowDown' });

    fireEvent.keyDown(month('2026-12'), { key: 'ArrowRight' });
    const focused = document.activeElement?.getAttribute('data-testid');
    fireEvent.keyDown(month('2027-01'), { key: 'Enter' });

    expect(focused).toBe('last-picker-month-2027-01');
    expect(onChange).toHaveBeenCalledWith('2027-01');
  });

  it('with a key move stopped by the latest month, keeps focus on the year button used next', () => {
    render(<Harness max="2027-12" min="2025-01" value="2027-12" />);
    open();
    fireEvent.keyDown(month('2027-12'), { key: 'ArrowRight' });
    const previous = screen.getByTestId('last-picker-previous');
    act(() => { previous.focus(); });

    fireEvent.click(previous);

    expect(month('2026-12')).toBeTruthy();
    expect(document.activeElement).toBe(previous);
  });

  it('with an empty choice, shows its text and offers it in the picker', () => {
    render(<Harness emptyChoice="At budget end" value="2026-12" />);
    open();

    fireEvent.click(screen.getByTestId('last-picker-empty'));

    expect(onChange).toHaveBeenCalledWith('');
    expect(field().textContent).toBe('At budget end');
  });

  it('without an empty choice, offers no way to clear the month', () => {
    render(<Harness value="2026-12" />);

    open();

    expect(screen.queryByTestId('last-picker-empty')).toBeNull();
  });

  it('when disabled, does not open and shows the lock', () => {
    render(<Harness disabled value="2026-11" />);

    open();
    fireEvent.keyDown(field(), { key: 'ArrowDown' });

    expect(screen.queryByTestId('last-picker')).toBeNull();
    expect(screen.getByTestId('last-lock')).toBeTruthy();
  });

  it('when it becomes disabled while open, closes the picker', () => {
    const view = render(<Harness value="2026-11" />);
    open();

    view.rerender(<Harness disabled value="2026-11" />);

    expect(screen.queryByTestId('last-picker')).toBeNull();
  });

  it('with an error, marks the field invalid and ties the message to it', () => {
    render(<Harness error="Before the first month" value="2026-10" />);

    const describedBy = field().getAttribute('aria-describedby');

    expect(field().getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').id).toBe(describedBy);
  });

  it('with any value, is 48 px high like the text field beside it', () => {
    render(<Harness value="2026-11" />);

    const { minHeight } = getComputedStyle(field());

    expect(minHeight).toBe('48px');
  });
});
