import { act, renderHook } from '@testing-library/react';

import { useSubmitTyped } from './useSubmitTyped';
import { TypedOutcome } from '../utils/TypedOutcome';

describe('useSubmitTyped', () => {
  it.each([['never takes', 'old', 0], ['takes', 'new', 1]])('when the parent %s the date that was passed on, submits accordingly', (_name, held, submitted) => {
    const onSubmit = jest.fn();
    let value = 'old';
    const settle = jest.fn(() => [TypedOutcome.Ready]).mockImplementationOnce(() => {
      value = held;
      return [TypedOutcome.Expanded];
    });
    const { result } = renderHook(() => useSubmitTyped({ settle, value, onSubmit }));

    act(() => result.current());

    expect(onSubmit).toHaveBeenCalledTimes(submitted);
  });
});
