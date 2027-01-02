import { render, screen } from '@testing-library/react';

import { SelectLookProvider } from '../SelectControl/selectLook';
import { SelectField, type SelectFieldProps } from './SelectField';

const ERROR = 'Choose a status';
const HINT = 'Shown on the invoice';
const OPTIONS = [
  { label: 'Choose', value: '' },
  { label: 'Draft', value: 'draft' },
];

function trigger(more: Partial<SelectFieldProps> = {}): HTMLElement {
  render(<SelectField accessibilityHint="Pick" label="Status" options={OPTIONS} testID="status" value="" onChange={jest.fn()} {...more} />);
  return screen.getByTestId('status-trigger');
}

const channels = (color: string): number[] => (color.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
const borderOf = (element: HTMLElement): number[] => channels(getComputedStyle(element).borderTopColor);
const inkOf = (element: HTMLElement): number[] => channels(getComputedStyle(element).color);

describe('SelectField error, hint and required', () => {
  it('with an error, draws the border in the colour of its message', () => {
    const box = trigger({ error: ERROR });

    const message = screen.getByRole('alert');

    expect(message.textContent).toBe(ERROR);
    expect(borderOf(box)).toEqual(inkOf(message));
  });

  it('with an error under a look with its own border colour, the error colour wins', () => {
    render(
      <SelectLookProvider borderColor="rgb(1, 2, 3)" look="field">
        <SelectField accessibilityHint="Pick" error={ERROR} label="Status" options={OPTIONS} testID="status" value="" onChange={jest.fn()} />
      </SelectLookProvider>,
    );

    expect(borderOf(screen.getByTestId('status-trigger'))).toEqual(inkOf(screen.getByRole('alert')));
  });

  it('with a hint and an error, describes the control by both, hint first', () => {
    const box = trigger({ error: ERROR, hint: HINT });

    const described = (box.getAttribute('aria-describedby') ?? '').split(' ').map((id) => document.getElementById(id)?.textContent);

    expect(described).toEqual([HINT, ERROR]);
  });

  it('with required, marks the label with a star', () => {
    trigger({ required: true });

    expect(screen.getByText('*', { exact: false })).toBeTruthy();
  });

  it.each([['no error', undefined], ['an empty error', '']])('with %s, keeps the border and adds no message, star or description', (_name, error) => {
    const plain = borderOf(trigger());
    document.body.innerHTML = '';

    const box = trigger({ error });

    expect([borderOf(box), box.getAttribute('aria-describedby'), screen.queryByRole('alert'), screen.queryByText('*', { exact: false })]).toEqual([plain, null, null, null]);
  });
});
