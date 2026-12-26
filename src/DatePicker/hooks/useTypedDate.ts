import { useEffect, useRef, useState } from 'react';

import { useDatePickerConfig } from './useDatePickerConfig';
import { useIncompleteFlag } from './useIncompleteFlag';
import { TypedOutcome } from '../utils/TypedOutcome';
import { expandTwoDigitYear, formatTyped, parseTyped } from '../utils/formatDate';
import { isWithinBounds } from '../utils/isoDate';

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
  /** Checks the typed text for a submit: reports the error of a refused one, expands a two-digit year. */
  settle: () => TypedOutcome;
  /** Drops the typed text and its error, e.g. when a day is picked in the calendar. */
  reset: () => void;
}

/** A typeable date: shows the locale display at rest, the numeric form while editing, emits only valid in-bounds dates. */
export function useTypedDate({ value, onChange, bounds, format, onError, onIncompleteChange, rangeMessage, editOnType = false }: TypedDateArgs): TypedDate {
  const { labels, locale } = useDatePickerConfig();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState('');
  const flagIncomplete = useIncompleteFlag(onIncompleteChange);
  const shownValue = useRef(value);

  const reset = (): void => {
    setEditing(false);
    onError?.(undefined);
    flagIncomplete(false);
  };

  useEffect(() => {
    if (shownValue.current === value) return;
    shownValue.current = value;
    const typedValue = text.trim() === '' ? '' : parseTyped(text, locale);
    if (editing && typedValue !== value) reset();
  });

  const verdict = (typed: string): string | undefined => {
    if (typed.trim() === '') return undefined;
    const parsed = parseTyped(typed, locale);
    if (parsed === null) return labels.invalidDate;
    return isWithinBounds(parsed, bounds.min, bounds.max) ? undefined : rangeMessage ?? labels.outOfRange;
  };

  const startEdit = (): void => {
    setEditing(true);
    setText(value === '' ? '' : formatTyped(value, locale));
  };

  const onText = (next: string): void => {
    setEditing(true);
    setText(next);
    const parsed = next.trim() === '' ? '' : parseTyped(next, locale);
    const message = verdict(next);
    flagIncomplete(message !== undefined);
    if (parsed === null) return;
    onError?.(message);
    if (message === undefined) onChange(parsed);
  };

  const settle = (): TypedOutcome => {
    if (!editing) return TypedOutcome.Ready;
    const settled = expandTwoDigitYear(text, locale);
    const message = verdict(settled);
    if (settled !== text) onText(settled);
    onError?.(message);
    if (message !== undefined) return TypedOutcome.Refused;
    return settled === text ? TypedOutcome.Ready : TypedOutcome.Expanded;
  };

  return {
    display: editing ? text : value === '' ? '' : format(value, locale),
    onText,
    onFocus: () => {
      if (!editOnType && !editing) startEdit();
    },
    onBlur: () => {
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
