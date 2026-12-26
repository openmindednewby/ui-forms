import { useEffect, useRef, useState } from 'react';

import { TypedOutcome } from '../utils/TypedOutcome';

/** Submits once no typed date is refused; after a year was expanded it waits for the form to hold the new date. */
export function useSubmitTyped(onSubmit?: () => void): (outcomes: TypedOutcome[]) => void {
  const latest = useRef(onSubmit);
  latest.current = onSubmit;
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    if (!waiting) return;
    setWaiting(false);
    latest.current?.();
  }, [waiting]);
  return (outcomes) => {
    if (outcomes.includes(TypedOutcome.Refused)) return;
    if (outcomes.includes(TypedOutcome.Expanded)) setWaiting(true);
    else latest.current?.();
  };
}
