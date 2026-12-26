import { useEffect, useState } from 'react';

import { useDatePickerConfig } from '../../DatePicker/hooks/useDatePickerConfig';
import { useIncompleteFlag } from '../../DatePicker/hooks/useIncompleteFlag';
import { isWithinBounds, parseIso } from '../../DatePicker/utils/isoDate';

import type { DateFieldProps } from '../types';

const TIME_TEXT = /^T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?$/;
const DATE_LENGTH = 'YYYY-MM-DD'.length;

interface Draft {
  text: string;
  valueThen: string;
}

export interface DraftDateArgs {
  fieldProps: DateFieldProps;
  withTime: boolean;
  onError?: (message: string | undefined) => void;
}

export interface DraftDate {
  text: string;
  /** Takes the typed text; `partMissing` when the browser says a part of the date is still empty. */
  onText: (next: string, partMissing?: boolean) => void;
  /** Checks the text when the field is left or submitted; false when it is not a usable date. */
  settle: (partMissing?: boolean) => boolean;
}

function isCompleteDate(text: string, withTime: boolean): boolean {
  const time = text.slice(DATE_LENGTH);
  return parseIso(text.slice(0, DATE_LENGTH)) !== null && (withTime ? TIME_TEXT.test(time) : time === '');
}

/** Holds an unfinished ISO date on screen and passes on only empty text or a complete, in-bounds date. */
export function useDraftDate({ fieldProps, withTime, onError }: DraftDateArgs): DraftDate {
  const { value, onChange, onIncompleteChange, min, max } = fieldProps;
  const flagIncomplete = useIncompleteFlag(onIncompleteChange);
  const { labels } = useDatePickerConfig();
  const [draft, setDraft] = useState<Draft | null>(null);
  const outdated = draft !== null && draft.valueThen !== value;
  const text = draft === null || outdated ? value : draft.text;

  useEffect(() => {
    if (!outdated) return;
    setDraft(null);
    onError?.(undefined);
    flagIncomplete(false);
  }, [outdated, onError, flagIncomplete]);

  const verdict = (typed: string, partMissing: boolean): string | undefined => {
    if (partMissing) return labels.invalidDate;
    if (typed === '') return undefined;
    if (!isCompleteDate(typed, withTime)) return labels.invalidDate;
    return isWithinBounds(typed, min, max) ? undefined : labels.outOfRange;
  };

  const hold = (typed: string): void => {
    setDraft({ text: typed, valueThen: value });
    flagIncomplete(true);
  };

  const onText = (next: string, partMissing = false): void => {
    const typed = next.trim();
    if (verdict(typed, partMissing) !== undefined) {
      hold(next);
      return;
    }
    setDraft(null);
    onError?.(undefined);
    flagIncomplete(false);
    onChange(typed);
  };

  const settle = (partMissing = false): boolean => {
    if (draft === null && !partMissing) return true;
    const message = verdict(text.trim(), partMissing);
    if (message === undefined) onText(text);
    else {
      if (draft === null) hold('');
      onError?.(message);
    }
    return message === undefined;
  };

  return { text, onText, settle };
}
