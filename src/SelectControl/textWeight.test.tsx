import { render, screen } from '@testing-library/react';

import { SelectControl, SelectLookProvider } from '../index';

const OPTIONS = [{ value: 'a', label: 'First' }];

function weightOf(native: boolean, textWeight?: '600'): string {
  render(
    <SelectLookProvider look="chip" textWeight={textWeight}>
      <SelectControl accessibilityLabel="Pick" native={native} options={OPTIONS} testID="sel" value="a" onChange={jest.fn()} />
    </SelectLookProvider>,
  );
  return getComputedStyle(native ? screen.getByTestId('sel') : screen.getByText('First')).fontWeight;
}

describe('SelectLookProvider', () => {
  it.each([true, false])('with a 600 text weight and native %s, draws the picked label at 600', (native) => {
    const weight = weightOf(native, '600');

    expect(weight).toBe('600');
  });

  it.each([true, false])('with no text weight and native %s, leaves the label weight alone', (native) => {
    const weight = weightOf(native);

    expect(weight).not.toBe('600');
  });
});
