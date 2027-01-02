import { render, screen } from '@testing-library/react';

import { SelectControl } from './SelectControl';
import { SelectLookProvider, type SelectLook } from './selectLook';
import { SelectValidationProvider } from './selectValidation';

const OPTIONS = [{ label: 'Open', value: 'open' }];
const MESSAGE_ID = 'message';

function nativeSelect(look: SelectLook, hasError: boolean): HTMLElement {
  const { unmount } = render(
    <SelectLookProvider look={look}>
      <SelectValidationProvider value={{ hasError, describedById: MESSAGE_ID }}>
        <SelectControl native accessibilityLabel="Status" options={OPTIONS} testID="sel" value="open" onChange={jest.fn()} />
      </SelectValidationProvider>
    </SelectLookProvider>,
  );
  const select = screen.getByTestId('sel');
  const copy = select.cloneNode(true) as HTMLElement;
  unmount();
  return copy;
}

describe('SelectControl with an error', () => {
  it.each<[SelectLook]>([['default'], ['field']])('as a native select in the %s look, turns its border to the error colour and is announced as invalid', (look) => {
    const plain = nativeSelect(look, false);

    const wrong = nativeSelect(look, true);

    expect(wrong.style.borderColor).not.toBe(plain.style.borderColor);
    expect([plain.getAttribute('aria-invalid'), wrong.getAttribute('aria-invalid'), wrong.getAttribute('aria-describedby')]).toEqual([null, 'true', MESSAGE_ID]);
  });

  it('as a combobox, is announced as invalid', () => {
    render(
      <SelectValidationProvider value={{ hasError: true }}>
        <SelectControl accessibilityLabel="Status" menuAnchor={{ listboxLabel: 'Statuses' }} options={OPTIONS} testID="sel" value="open" onChange={jest.fn()} />
      </SelectValidationProvider>,
    );

    expect(screen.getByRole('combobox').getAttribute('aria-invalid')).toBe('true');
  });
});
