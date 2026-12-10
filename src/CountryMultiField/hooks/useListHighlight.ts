import { useCallback, useState } from 'react';

import type { NativeSyntheticEvent, TextInputKeyPressEventData } from 'react-native';

export interface ListHighlight {
  index: number;
  moved: boolean;
  onKeyPress: (event: NativeSyntheticEvent<TextInputKeyPressEventData>) => void;
}

const STEP: Readonly<Record<string, number | undefined>> = { ArrowDown: 1, ArrowUp: -1 };

/** The highlighted row of a list driven from its search box: Arrow Down / Up move it, a new `resetKey` puts it back on the first row. */
export function useListHighlight(count: number, resetKey: string): ListHighlight {
  const [state, setState] = useState({ index: 0, moved: false, resetKey });
  const current = state.resetKey === resetKey ? state : { index: 0, moved: false, resetKey };
  if (current !== state) setState(current);
  const onKeyPress = useCallback((event: NativeSyntheticEvent<TextInputKeyPressEventData>): void => {
    const step = STEP[event.nativeEvent.key];
    if (step === undefined || count === 0) return;
    event.preventDefault();
    setState((prev) => ({ index: Math.min(count - 1, Math.max(0, prev.index + step)), moved: true, resetKey: prev.resetKey }));
  }, [count]);
  return { index: Math.min(current.index, Math.max(0, count - 1)), moved: current.moved, onKeyPress };
}
