import { useEffect, useRef } from 'react';

import type { DateBounds } from '../types';

interface OutsideChange {
  value: string;
  bounds: DateBounds;
  onValue: () => void;
  onBounds: () => void;
}

/** Runs `onValue` after the value changed, else `onBounds` after only the bounds did. */
export function useOutsideChange({ value, bounds: { min, max }, onValue, onBounds }: OutsideChange): void {
  const seen = useRef({ value, min, max });
  useEffect(() => {
    const before = seen.current;
    seen.current = { value, min, max };
    if (before.value !== value) onValue();
    else if (before.min !== min || before.max !== max) onBounds();
  });
}
