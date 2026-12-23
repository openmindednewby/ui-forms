import { useCallback, useRef, useState } from 'react';

import type { TextInput } from 'react-native';

import { applyBackspace, applyEntry, type CodeEntry } from './codeDigits';

/** State and handlers behind one CodeInput. */
export interface CodeInputState {
  digits: string[];
  refs: React.MutableRefObject<(TextInput | null)[]>;
  change: (index: number, text: string) => void;
  keyPress: (index: number, key: string) => void;
}

/** Holds the digits, moves focus and calls `onComplete` once per finished code. */
export function useCodeInput(length: number, onComplete: (code: string) => void): CodeInputState {
  const [digits, setDigits] = useState<string[]>(() => Array.from({ length }, () => ''));
  const refs = useRef<(TextInput | null)[]>([]);
  const completed = useRef('');

  const commit = useCallback((entry: CodeEntry | null): void => {
    if (entry === null) return;
    setDigits(entry.digits);
    refs.current[entry.focusIndex]?.focus();
    const code = entry.digits.join('');
    if (code.length < length) {
      completed.current = '';
      return;
    }
    if (completed.current === code) return;
    completed.current = code;
    onComplete(code);
  }, [length, onComplete]);

  const change = (index: number, text: string): void => commit(applyEntry(digits, index, text));
  const keyPress = (index: number, key: string): void => {
    if (key === 'Backspace') commit(applyBackspace(digits, index));
  };

  return { digits, refs, change, keyPress };
}
