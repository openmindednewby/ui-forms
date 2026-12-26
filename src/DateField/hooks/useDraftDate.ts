import { useState } from 'react';

import { useDatePickerConfig } from '../../DatePicker/hooks/useDatePickerConfig';
import { useIncompleteFlag } from '../../DatePicker/hooks/useIncompleteFlag';
import { useOutsideChange } from '../../DatePicker/hooks/useOutsideChange';
import { TypedOutcome } from '../../DatePicker/utils/TypedOutcome';
import { parseIso } from '../../DatePicker/utils/isoDate';
import { readTyped, type ReadDate } from '../../DatePicker/utils/readTyped';

import type { DateFieldProps } from '../types';

const TIME_TEXT = /^T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?$/;
const DATE_LENGTH = 'YYYY-MM-DD'.length;

interface Draft {
  text: string;
  valueThen: string;
  partMissing: boolean;
}

export interface DraftDateArgs {
  fieldProps: DateFieldProps;
  withTime: boolean;
  onError?: (message: string | undefined) => void;
  /** Runs after a value from outside replaced the held text. */
  onDropped?: () => void;
}

export interface DraftDate {
  text: string;
  /** Takes the typed text; `partMissing` when the browser says a part of the date is still empty. */
  onText: (next: string, partMissing?: boolean) => void;
  /** Reads the held text under the bounds of now when the field is left or submitted. */
  settle: (partMissing?: boolean) => TypedOutcome;
}

function completeDate(text: string, withTime: boolean): string | null {
  const time = text.slice(DATE_LENGTH);
  const isComplete = parseIso(text.slice(0, DATE_LENGTH)) !== null && (withTime ? TIME_TEXT.test(time) : time === '');
  return isComplete ? text : null;
}

/** Holds an unfinished ISO date on screen and passes on only empty text or a complete, in-bounds date. */
export function useDraftDate({ fieldProps, withTime, onError, onDropped }: DraftDateArgs): DraftDate {
  const { value, onChange, onIncompleteChange, min, max } = fieldProps;
  const flagIncomplete = useIncompleteFlag(onIncompleteChange);
  const { labels } = useDatePickerConfig();
  const [draft, setDraft] = useState<Draft | null>(null);
  const held = draft !== null && draft.valueThen === value ? draft : null;
  const text = held?.text ?? value;

  const read = (typed: string, partMissing: boolean): ReadDate =>
    partMissing
      ? { iso: null, message: labels.invalidDate, complete: false }
      : readTyped(typed, { parse: (raw) => completeDate(raw, withTime), bounds: { min, max }, invalidDate: labels.invalidDate, outOfRange: labels.outOfRange });

  const release = (): void => {
    setDraft(null);
    onError?.(undefined);
    flagIncomplete(false);
  };

  const onText = (next: string, partMissing = false): void => {
    const { iso } = read(next, partMissing);
    if (iso === null) {
      setDraft({ text: next, valueThen: value, partMissing });
      flagIncomplete(true);
      return;
    }
    release();
    onChange(iso);
  };

  const settle = (partMissing = false): TypedOutcome => {
    if (held === null && !partMissing) return TypedOutcome.Ready;
    const { iso, message } = read(text, partMissing);
    if (iso === null) {
      onText(held?.text ?? '', partMissing);
      onError?.(message);
      return TypedOutcome.Refused;
    }
    if (iso === value) {
      release();
      return TypedOutcome.Ready;
    }
    onText(text);
    return TypedOutcome.Expanded;
  };

  useOutsideChange({
    value,
    bounds: { min, max },
    onValue: () => {
      if (draft === null) return;
      release();
      onDropped?.();
    },
    onBounds: () => {
      if (held !== null && read(held.text, held.partMissing).iso !== null) onText(held.text);
    },
  });

  return { text, onText, settle };
}
