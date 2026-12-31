import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';

import { clampToBounds } from '../utils/isoDate';

import type { DateBounds } from '../types';

export interface RovingFocusInput {
  initial: string;
  bounds: DateBounds;
  domIdOf: (value: string) => string;
  /** The value a key moves focus to, or `null` when the key is not a grid move. */
  nextOf: (value: string, key: string, shiftKey: boolean) => string | null;
  onPick: (value: string) => void;
}

export interface RovingFocus {
  focused: string;
  moveTo: (value: string) => void;
  onKey: (event: KeyboardEvent<HTMLButtonElement>, value: string) => void;
}

/** Roving focus for a picker grid: focuses `initial` on mount, then follows key moves inside the bounds. */
export function useRovingFocus({ initial, bounds, domIdOf, nextOf, onPick }: RovingFocusInput): RovingFocus {
  const [focused, setFocused] = useState(initial);
  const focusPending = useRef(true);
  const { min, max } = bounds;

  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    document.getElementById(domIdOf(focused))?.focus();
  }, [focused, domIdOf]);

  const moveTo = useCallback((value: string) => setFocused(clampToBounds(value, min, max)), [min, max]);

  const onKey = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, value: string) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onPick(value);
        return;
      }
      const next = nextOf(value, event.key, event.shiftKey);
      if (next === null) return;
      event.preventDefault();
      const target = clampToBounds(next, min, max);
      if (target === focused) return;
      focusPending.current = true;
      setFocused(target);
    },
    [focused, min, max, nextOf, onPick],
  );

  return { focused, moveTo, onKey };
}
