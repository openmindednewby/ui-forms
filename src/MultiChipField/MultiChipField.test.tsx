import React, { useState } from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import { MultiChipField, type MultiChipFieldProps } from './MultiChipField';

const OPTIONS = [
  { label: 'December 2026', value: '2026-12' },
  { label: 'July 2027', value: '2027-07' },
];

const onChange = jest.fn();

const Harness = (overrides: Partial<MultiChipFieldProps>): React.ReactElement => {
  const [values, setValues] = useState<readonly string[]>(overrides.values ?? ['2026-12']);
  return (
    <MultiChipField
      accessibilityHint="Adds one"
      chipLabels={{ removeLabel: (label) => `Remove ${label}`, removeHint: 'Removes it' }}
      label="Extra months"
      options={OPTIONS}
      placeholder="Add month"
      testID="extra"
      {...overrides}
      values={values}
      onChange={(next) => { onChange(next); setValues(next); }}
    />
  );
};

describe('MultiChipField', () => {
  beforeEach(() => { onChange.mockClear(); });

  it('with a chip pressed, removes only that value and moves focus to the add button', () => {
    render(<Harness values={['2026-12', '2027-07']} />);

    act(() => { fireEvent.click(screen.getByRole('button', { name: 'Remove December 2026' })); });

    expect(onChange).toHaveBeenCalledWith(['2027-07']);
    expect(document.activeElement).toBe(screen.getByTestId('extra-trigger'));
  });

  it('with the add button pressed and an option picked, appends it', () => {
    render(<Harness />);

    fireEvent.click(screen.getByRole('combobox', { name: 'Extra months: Add month' }));
    fireEvent.click(screen.getByText('July 2027'));

    expect(onChange).toHaveBeenCalledWith(['2026-12', '2027-07']);
  });

  it('with only the keyboard, marks an option, picks it and keeps focus on the add button', () => {
    render(<Harness values={[]} />);
    const add = screen.getByTestId('extra-trigger');
    act(() => { add.focus(); });

    fireEvent.keyDown(add, { key: 'ArrowDown' });
    fireEvent.keyDown(add, { key: 'ArrowDown' });
    const marked = add.getAttribute('aria-activedescendant');
    fireEvent.keyDown(add, { key: 'Enter' });

    expect(marked).toBe('extra-option-2027-07');
    expect(onChange.mock.calls).toEqual([[['2027-07']]]);
    expect(screen.queryByTestId('extra-menu')).toBeNull();
    expect(document.activeElement).toBe(add);
  });

  it('with an option clicked, gives focus to the add button', () => {
    render(<Harness />);
    fireEvent.click(screen.getByTestId('extra-trigger'));

    act(() => { fireEvent.click(screen.getByText('July 2027')); });

    expect(document.activeElement).toBe(screen.getByTestId('extra-trigger'));
  });

  it('with a removal the parent refuses, leaves the focus alone when the values change later', () => {
    const field = (values: string[]): React.ReactElement => (
      <MultiChipField accessibilityHint="Adds one" chipLabels={{ removeLabel: (label) => `Remove ${label}`, removeHint: 'Removes it' }} label="Extra months" options={OPTIONS} placeholder="Add month" testID="extra" values={values} onChange={jest.fn()} />
    );
    const view = render(field(['2026-12']));
    fireEvent.click(screen.getByTestId('extra-chip-2026-12'));

    view.rerender(field(['2026-12', '2027-07']));

    expect(document.activeElement).toBe(document.body);
  });

  it('with a refused removal and the focus in another field, does not take it when the value goes later', () => {
    const page = (values: string[]): React.ReactElement => (
      <>
        <input data-testid="other" />
        <MultiChipField accessibilityHint="Adds one" chipLabels={{ removeLabel: (label) => `Remove ${label}`, removeHint: 'Removes it' }} label="Extra months" options={OPTIONS} placeholder="Add month" testID="extra" values={values} onChange={jest.fn()} />
      </>
    );
    const view = render(page(['2026-12']));
    fireEvent.click(screen.getByTestId('extra-chip-2026-12'));
    act(() => { screen.getByTestId('other').focus(); });

    view.rerender(page([]));

    expect(document.activeElement).toBe(screen.getByTestId('other'));
  });

  it('when disabled, changes nothing on either button and dims both', () => {
    render(<Harness disabled />);

    fireEvent.click(screen.getByTestId('extra-chip-2026-12'));
    fireEvent.click(screen.getByTestId('extra-trigger'));

    expect(onChange).not.toHaveBeenCalled();
    expect(screen.queryByText('July 2027')).toBeNull();
    expect(getComputedStyle(screen.getByTestId('extra-box')).opacity).toBe('0.5');
  });

  it('with every option chosen, disables the add button only', () => {
    render(<Harness values={['2026-12', '2027-07']} />);

    const states = ['extra-trigger', 'extra-chip-2026-12'].map((id) => screen.getByTestId(id).getAttribute('aria-disabled'));

    expect(states).toEqual(['true', null]);
  });

  it('with chips and the add button, draws each 48 px high', () => {
    render(<Harness />);

    const heights = ['extra-chip-2026-12', 'extra-trigger'].map((id) => getComputedStyle(screen.getByTestId(id)).minHeight);

    expect(heights).toEqual(['48px', '48px']);
  });

  it('with an error, ties the message to the add button', () => {
    render(<Harness error="Pick a month of the plan" />);

    const describedBy = screen.getByTestId('extra-trigger').getAttribute('aria-describedby');

    expect(screen.getByRole('alert').id).toBe(describedBy);
  });
});
