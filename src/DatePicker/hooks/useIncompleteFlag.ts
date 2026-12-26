import { useCallback, useEffect, useRef } from 'react';

/** Tells the form when a field starts or stops holding an unusable date; an unmounted field releases it. */
export function useIncompleteFlag(onIncompleteChange?: (incomplete: boolean) => void): (incomplete: boolean) => void {
  const latest = useRef(onIncompleteChange);
  latest.current = onIncompleteChange;
  const flagged = useRef(false);
  const flag = useCallback((incomplete: boolean): void => {
    if (flagged.current === incomplete) return;
    flagged.current = incomplete;
    latest.current?.(incomplete);
  }, []);
  useEffect(() => () => flag(false), [flag]);
  return flag;
}
