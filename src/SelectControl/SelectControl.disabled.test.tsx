import { fireEvent, render, screen } from '@testing-library/react';

import { SelectControl } from './SelectControl';

const OPTIONS = [
  { label: 'Open', value: 'open' },
  { label: 'Closed', value: 'closed' },
];

function renderDisabled(native: boolean): jest.Mock {
  const onChange = jest.fn();
  render(<SelectControl disabled accessibilityLabel="Status: Open" native={native} options={OPTIONS} testID="sel" value="open" onChange={onChange} />);
  return onChange;
}

describe('SelectControl disabled', () => {
  it('with native and disabled, renders a disabled select announced as disabled', () => {
    renderDisabled(true);

    const select = screen.getByTestId('sel') as HTMLSelectElement;

    expect([select.disabled, select.getAttribute('aria-disabled')]).toEqual([true, 'true']);
  });

  it('with the menu trigger disabled, a press opens no menu and is announced as disabled', () => {
    renderDisabled(false);

    fireEvent.click(screen.getByTestId('sel-trigger'));

    expect([screen.queryByTestId('sel-menu'), screen.getByTestId('sel-trigger').getAttribute('aria-disabled')]).toEqual([null, 'true']);
  });

  it('with the menu trigger disabled, Enter and Space change nothing', () => {
    const onChange = renderDisabled(false);

    fireEvent.keyDown(screen.getByTestId('sel-trigger'), { key: 'Enter' });
    fireEvent.keyDown(screen.getByTestId('sel-trigger'), { key: ' ' });

    expect([onChange.mock.calls.length, screen.queryByTestId('sel-menu')]).toEqual([0, null]);
  });
});
