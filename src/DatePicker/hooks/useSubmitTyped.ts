import { useEffect, useRef, useState } from 'react';

import { TypedOutcome } from '../utils/TypedOutcome';

const MAX_WAITS = 3;

/** Submits once no typed date is refused; a date passed on just now is first given to the form, so it never submits the old one. */
export function useSubmitTyped(settle: () => TypedOutcome[], onSubmit?: () => void): () => void {
  const latest = useRef({ settle, onSubmit });
  latest.current = { settle, onSubmit };
  const [waits, setWaits] = useState(0);
  const run = useRef((waited: number): void => {
    const outcomes = latest.current.settle();
    if (outcomes.includes(TypedOutcome.Expanded) && waited < MAX_WAITS) {
      setWaits(waited + 1);
      return;
    }
    setWaits(0);
    if (!outcomes.includes(TypedOutcome.Refused)) latest.current.onSubmit?.();
  });
  useEffect(() => {
    if (waits > 0) run.current(waits);
  }, [waits]);
  return () => run.current(0);
}
