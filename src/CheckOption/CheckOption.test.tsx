import { fireEvent, render, screen } from '@testing-library/react';

import { CheckOption } from './CheckOption';

describe('CheckOption', () => {
  it('when pressed while off, calls onToggle with true', () => {
    const onToggle = jest.fn();
    render(<CheckOption accessibilityHint="Turns monitoring on" checked={false} label="Enrol in ongoing monitoring" testID="co" onToggle={onToggle} />);

    fireEvent.click(screen.getByTestId('co'));

    expect(onToggle).toHaveBeenCalledWith(true);
  });

  it('when pressed while on, calls onToggle with false', () => {
    const onToggle = jest.fn();
    render(<CheckOption checked accessibilityHint="Turns monitoring off" label="Enrol in ongoing monitoring" testID="co-on" onToggle={onToggle} />);

    fireEvent.click(screen.getByTestId('co-on'));

    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it('when disabled, ignores a press', () => {
    const onToggle = jest.fn();
    render(<CheckOption disabled accessibilityHint="Turns EDD on" checked={false} label="Enhanced Due Diligence" testID="co-off" onToggle={onToggle} />);

    fireEvent.click(screen.getByTestId('co-off'));

    expect(onToggle).not.toHaveBeenCalled();
  });

  it('in a group, keeps at least a 44 px row and no own bottom margin', () => {
    render(<CheckOption accessibilityHint="Turns media on" checked={false} hint="Off by default" label="Check adverse media" testID="co-row" onToggle={jest.fn()} />);

    const style = getComputedStyle(screen.getByTestId('co-row'));

    expect(parseFloat(style.minHeight)).toBeGreaterThanOrEqual(44);
    expect(style.marginBottom).toBe('0px');
  });
});
