import { useEffect, useRef, useState } from 'react';

import { TypedOutcome } from '../utils/TypedOutcome';

export interface SubmitTypedArgs {
  settle: () => TypedOutcome[];
  /** What the form holds now; a date passed on counts as taken once this changes. */
  value: string;
  onSubmit?: () => void;
}

/** Submits once every typed date is the one the form holds; a date passed on that the form never takes is not submitted. */
export function useSubmitTyped(args: SubmitTypedArgs): () => void {
  const latest = useRef(args);
  latest.current = args;
  const [valueBefore, setValueBefore] = useState<string | null>(null);
  const run = useRef((): void => {
    const { settle, value, onSubmit } = latest.current;
    const outcomes = settle();
    setValueBefore(outcomes.includes(TypedOutcome.Expanded) ? value : null);
    if (outcomes.every((outcome) => outcome === TypedOutcome.Ready)) onSubmit?.();
  });
  useEffect(() => {
    if (valueBefore === null) return;
    if (latest.current.value === valueBefore) setValueBefore(null);
    else run.current();
  }, [valueBefore]);
  return () => run.current();
}
