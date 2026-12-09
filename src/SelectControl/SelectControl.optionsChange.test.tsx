import React from 'react';

import { act, fireEvent, render, screen } from '@testing-library/react';

import type { ControlOption } from '../controls/controlTypes';
import { SelectControl, type SelectControlProps } from './SelectControl';

const TID = 'tenant';
const TRIGGER = `${TID}-trigger`;
const MENU = `${TID}-menu`;
const LOADING: readonly ControlOption[] = [{ label: 'Loading', value: '' }];
const EMPTY: readonly ControlOption[] = [];
const LOADED_COUNT = 64;
const LOADED: readonly ControlOption[] = Array.from({ length: LOADED_COUNT }, (_unused, i) => ({ label: `Tenant ${String(i)}`, value: `t${String(i)}` }));
const REORDERED: readonly ControlOption[] = [{ label: 'New first', value: 'n0' }, ...LOADED];

function picker(options: readonly ControlOption[], extra: Partial<SelectControlProps> = {}): React.ReactElement {
  return (
    <SelectControl accessibilityLabel="Tenant" options={options} placeholder="Pick" testID={TID} value="" onChange={jest.fn()} {...extra} />
  );
}

function optionIds(): string[] {
  return screen.queryAllByTestId(new RegExp(`^${TID}-option-`)).map((el) => el.getAttribute('data-testid') ?? '');
}

function highlightedId(): string | null {
  return screen.getByTestId(TRIGGER).getAttribute('aria-activedescendant');
}

describe('SelectControl options change while open', () => {
  it.each([
    ['menu', {}],
    ['listbox', { menuAnchor: { listboxLabel: 'Tenants' } }],
  ])('with options arriving after the %s opened (1, then 0, then 64), keeps it open and shows the new options', (_mode, extra: Partial<SelectControlProps>) => {
    const view = render(picker(LOADING, extra));
    fireEvent.click(screen.getByTestId(TRIGGER));

    act(() => { view.rerender(picker(EMPTY, extra)); });
    act(() => { view.rerender(picker(LOADED, extra)); });

    expect(screen.getByTestId(MENU)).toBeTruthy();
    expect(optionIds()).toHaveLength(LOADED_COUNT);
    expect(screen.getByTestId(TRIGGER).getAttribute('aria-expanded')).toBe('true');
  });

  it('with a selected value still present in the new options, keeps it marked as selected', () => {
    const view = render(picker(LOADED.slice(0, 3), { value: 't2' }));
    fireEvent.click(screen.getByTestId(TRIGGER));

    act(() => { view.rerender(picker(LOADED, { value: 't2' })); });

    expect(screen.getByTestId(MENU)).toBeTruthy();
    expect(screen.getByTestId(TRIGGER).textContent).toContain('Tenant 2');
  });

  it('with a highlighted option still present after the options are reordered, keeps the same option highlighted', () => {
    const view = render(picker(LOADED, { menuAnchor: { listboxLabel: 'Tenants' } }));
    fireEvent.keyDown(screen.getByTestId(TRIGGER), { key: 'ArrowDown' });
    fireEvent.keyDown(screen.getByTestId(TRIGGER), { key: 'ArrowDown' });
    const before = highlightedId();

    act(() => { view.rerender(picker(REORDERED, { menuAnchor: { listboxLabel: 'Tenants' } })); });

    expect(screen.getByTestId(MENU)).toBeTruthy();
    expect(highlightedId()).toBe(before);
  });

  it('with the highlighted option gone from the new options, drops the highlight and keeps the menu open', () => {
    const view = render(picker(LOADED, { menuAnchor: { listboxLabel: 'Tenants' } }));
    fireEvent.keyDown(screen.getByTestId(TRIGGER), { key: 'ArrowDown' });

    act(() => { view.rerender(picker(LOADED.slice(1), { menuAnchor: { listboxLabel: 'Tenants' } })); });

    expect(screen.getByTestId(MENU)).toBeTruthy();
    expect(highlightedId()).toBeNull();
  });
});
