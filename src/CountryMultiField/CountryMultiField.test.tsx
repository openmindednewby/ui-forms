import React, { useState } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { CountryMultiField, type CountryMultiFieldLabels } from './CountryMultiField';

const LABELS: CountryMultiFieldLabels = { searchPlaceholder: 'Search', optionHint: 'Toggles', removeLabel: (name) => `Remove ${name}`, removeHint: 'Removes', noMatches: 'None' };
const OPTIONS = [
  { value: 'CY', label: 'Cyprus', detail: 'CY' },
  { value: 'GR', label: 'Greece', detail: 'GR' },
  { value: 'IT', label: 'Italy', detail: 'IT' },
];

function Harness({ onChange, initial = [] }: { onChange: jest.Mock; initial?: string[] }): React.ReactElement {
  const [values, setValues] = useState(initial);
  const change = (next: string[]): void => { onChange(next); setValues(next); };
  return <CountryMultiField accessibilityHint="Pick" accessibilityLabel="Country" labels={LABELS} options={OPTIONS} testID="cmf" values={values} onChange={change} />;
}

const search = (): HTMLElement => screen.getByTestId('cmf-search');
const press = (key: string): void => { fireEvent.keyDown(search(), { key }); };
const type = (text: string): void => { fireEvent.change(search(), { target: { value: text } }); };
const pick = (testID: string): void => { fireEvent.click(screen.getByTestId(testID)); };

describe('CountryMultiField', () => {
  it('with two countries pressed, reports both codes in pick order', () => {
    const onChange = jest.fn();
    render(<Harness onChange={onChange} />);
    pick('cmf-option-GR');

    pick('cmf-option-CY');

    expect(onChange).toHaveBeenLastCalledWith(['GR', 'CY']);
  });

  it('with a picked country pressed again, removes it', () => {
    const onChange = jest.fn();
    render(<Harness initial={['GR']} onChange={onChange} />);

    pick('cmf-option-GR');

    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('with a chip pressed, removes its country', () => {
    const onChange = jest.fn();
    render(<Harness initial={['CY', 'IT']} onChange={onChange} />);

    pick('cmf-chip-CY');

    expect(onChange).toHaveBeenLastCalledWith(['IT']);
  });

  it('with a name typed and Enter pressed, toggles the first match', () => {
    const onChange = jest.fn();
    render(<Harness onChange={onChange} />);
    type('ital');

    press('Enter');

    expect(onChange).toHaveBeenLastCalledWith(['IT']);
  });

  it('with Arrow Down twice and Arrow Up once, Enter toggles the second row', () => {
    const onChange = jest.fn();
    render(<Harness onChange={onChange} />);
    press('ArrowDown');
    press('ArrowDown');
    press('ArrowUp');

    press('Enter');

    expect(onChange).toHaveBeenLastCalledWith(['GR']);
  });

  it('with Arrow Down past the last row, stays on the last row', () => {
    const onChange = jest.fn();
    render(<Harness onChange={onChange} />);
    for (let i = 0; i < OPTIONS.length + 1; i += 1) press('ArrowDown');

    press('Enter');

    expect(onChange).toHaveBeenLastCalledWith(['IT']);
  });

  it('with a query that matches nothing, Enter changes nothing', () => {
    const onChange = jest.fn();
    render(<Harness onChange={onChange} />);
    type('zzz');

    press('Enter');

    expect(onChange).not.toHaveBeenCalled();
  });
});
