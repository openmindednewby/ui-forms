import { fireEvent, render, screen } from '@testing-library/react';

import { MoneyField } from './MoneyField';

describe('MoneyField', () => {
  it('with typed text, reports the cleaned decimal string', () => {
    const onChange = jest.fn();
    render(<MoneyField accessibilityHint="Type the price" accessibilityLabel="Price" places={4} testID="price" value="" onChange={onChange} />);

    fireEvent.change(screen.getByTestId('price'), { target: { value: '1,23456' } });

    expect(onChange).toHaveBeenCalledWith('1.2345');
  });

  it('with the box left on a short fraction, reports the padded amount and calls onBlur', () => {
    const onChange = jest.fn();
    const onBlur = jest.fn();
    render(<MoneyField accessibilityHint="Type the amount" accessibilityLabel="Amount" testID="amount" value="2.5" onBlur={onBlur} onChange={onChange} />);

    fireEvent.blur(screen.getByTestId('amount'));

    expect(onChange).toHaveBeenCalledWith('2.50');
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it('with the box left on a settled amount, reports no change', () => {
    const onChange = jest.fn();
    render(<MoneyField accessibilityHint="Type the amount" accessibilityLabel="Amount" testID="amount" value="2.50" onChange={onChange} />);

    fireEvent.blur(screen.getByTestId('amount'));

    expect(onChange).not.toHaveBeenCalled();
  });
});
