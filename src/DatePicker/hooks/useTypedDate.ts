import { useEffect, useRef, useState } from 'react';

import { useDatePickerConfig } from './useDatePickerConfig';
import { useIncompleteFlag } from './useIncompleteFlag';
import { useOutsideChange } from './useOutsideChange';
import { TypedOutcome } from '../utils/TypedOutcome';
import { expandTwoDigitYear, formatTyped, parseTyped } from '../utils/formatDate';
import { readTyped, type ReadDate } from '../utils/readTyped';

import type { DateBounds } from '../types';

export interface TypedDateArgs {
  value: string;
  onChange: (value: string) => void;
  bounds: DateBounds;
  format: (iso: string, locale?: string) => string;
  onError?: (message: string | undefined) => void;
  /** True while the typed text was not emitted because it is no usable date. */
  onIncompleteChange?: (incomplete: boolean) => void;
  /** Replaces the out-of-bounds error, e.g. a range end order message. */
  rangeMessage?: string;
  /** True when the bounds just changed from outside, e.g. a range its form cleared: the typed text is dropped, not passed on. */
  areBoundsFromOutside?: () => boolean;
  /** Keeps the locale display on focus until the user edits (`onEdit` or typing). */
  editOnType?: boolean;
}

export interface TypedDate {
  display: string;
  onText: (text: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  /** Starts editing: the text becomes `replacement` when given, else the typed numeric form; true when it applied `replacement`. */
  onEdit: (replacement?: string) => boolean;
  /** Reads the typed text under the bounds of now: reports a refused one, passes on a date the value does not hold yet. */
  settle: () => TypedOutcome;
  /** Drops the typed text and its error, e.g. when a day is picked in the calendar. */
  reset: () => void;
}

/** A typeable date: shows the locale display at rest, the numeric form while editing, emits only valid in-bounds dates. */
export function useTypedDate({ value, onChange, bounds, format, onError, onIncompleteChange, rangeMessage, areBoundsFromOutside, editOnType = false }: TypedDateArgs): TypedDate {
  const { labels, locale } = useDatePickerConfig();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const flagIncomplete = useIncompleteFlag(onIncompleteChange);
  const focused = useRef(false);
  const passedOn = useRef<string | null>(null);

  const read = (typed: string): ReadDate =>
    readTyped(typed, { parse: (raw) => parseTyped(raw, locale), bounds, invalidDate: labels.invalidDate, outOfRange: rangeMessage ?? labels.outOfRange });

  const reset = (): void => {
    setEditing(false);
    onError?.(undefined);
    flagIncomplete(false);
  };

  const startEdit = (): void => {
    setEditing(true);
    setText(value === '' ? '' : formatTyped(value, locale));
  };

  const onText = (next: string): void => {
    setEditing(true);
    setText(next);
    const { iso, message, complete } = read(next);
    flagIncomplete(iso === null);
    if (iso !== null || complete) onError?.(message);
    if (iso !== null) onChange(iso);
  };

  const settle = (): TypedOutcome => {
    if (!editing) return TypedOutcome.Ready;
    const settled = expandTwoDigitYear(text, locale);
    const { iso, message } = read(settled);
    if (iso === null) {
      setText(settled);
      onError?.(message);
      return TypedOutcome.Refused;
    }
    if (iso !== value) {
      if (passedOn.current === iso) return TypedOutcome.Expanded;
      onText(settled);
      setEditing(focused.current);
      return TypedOutcome.Expanded;
    }
    onError?.(undefined);
    flagIncomplete(false);
    return TypedOutcome.Ready;
  };

  useEffect(() => {
    passedOn.current = null;
  });
  useOutsideChange({
    value,
    bounds,
    onValue: () => {
      if (editing && read(text).iso !== value) reset();
    },
    onBounds: () => {
      if (editing && areBoundsFromOutside?.() === true) {
        reset();
        return;
      }
      const { iso } = read(text);
      if (!editing || iso === null || iso === value) return;
      passedOn.current = iso;
      onText(text);
      setEditing(focused.current);
    },
  });

  return {
    display: editing ? text : value === '' ? '' : format(value, locale),
    onText,
    onFocus: () => {
      focused.current = true;
      if (!editOnType && !editing) startEdit();
    },
    onBlur: () => {
      focused.current = false;
      if (settle() !== TypedOutcome.Refused) setEditing(false);
    },
    onEdit: (replacement) => {
      if (editing) return false;
      if (replacement !== undefined) onText(replacement);
      else startEdit();
      return replacement !== undefined;
    },
    settle,
    reset,
  };
}
