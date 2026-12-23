import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { ThemedTextInput } from '../ThemedTextInput/ThemedTextInput';

import { useCodeInput } from './useCodeInput';

const DEFAULT_LENGTH = 6;
const BOX_HEIGHT = 52;
const BOX_MIN_WIDTH = 44;
const BOX_FONT_SIZE = 22;
const GAP = 6;
const SEPARATOR_WIDTH = 10;
const SEPARATOR_HEIGHT = 2;
const MIN_SPLIT_LENGTH = 4;
const HALF = 2;

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: GAP },
  box: { flex: 1, minWidth: BOX_MIN_WIDTH, height: BOX_HEIGHT, padding: 0, textAlign: 'center', fontSize: BOX_FONT_SIZE, fontVariant: ['tabular-nums'] },
  separator: { width: SEPARATOR_WIDTH, height: SEPARATOR_HEIGHT },
});

export interface CodeInputProps {
  /** Number of digit boxes (default 6). */
  length?: number;
  /** Called once with the code each time every box is filled. */
  onComplete: (code: string) => void;
  disabled?: boolean;
  /** Draws every box with the error border and marks it invalid. */
  error?: boolean;
  autoFocus?: boolean;
  testID?: string;
  accessibilityLabel: string;
  accessibilityHint: string;
  /** Translated label of one box, e.g. "Digit 3 of 6". */
  digitLabel: (position: number, length: number) => string;
}

function splitIndex(length: number): number {
  return length >= MIN_SPLIT_LENGTH && length % HALF === 0 ? length / HALF : -1;
}

/** One box per digit of a one-time code: typing advances, Backspace goes back, paste and autofill fill every box. */
export const CodeInput = ({
  length = DEFAULT_LENGTH,
  onComplete,
  disabled = false,
  error = false,
  autoFocus = false,
  testID = 'code-input',
  accessibilityLabel,
  accessibilityHint,
  digitLabel,
}: CodeInputProps): React.ReactElement => {
  const { theme } = useUi();
  const { digits, refs, change, keyPress } = useCodeInput(length, onComplete);
  const split = splitIndex(length);

  return (
    <View accessibilityLabel={accessibilityLabel} role="group" style={styles.row} testID={testID}>
      {digits.map((digit, index) => (
        <React.Fragment key={index}>
          {index === split ? <View style={[styles.separator, { backgroundColor: theme.colors.border }]} /> : null}
          <ThemedTextInput
            ref={(node) => {
              refs.current[index] = node;
            }}
            selectTextOnFocus
            accessibilityHint={accessibilityHint}
            accessibilityLabel={digitLabel(index + 1, length)}
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            autoFocus={autoFocus && index === 0}
            editable={!disabled}
            hasError={error}
            inputMode="numeric"
            keyboardType="number-pad"
            style={styles.box}
            testID={`${testID}-digit-${index}`}
            textContentType={index === 0 ? 'oneTimeCode' : 'none'}
            value={digit}
            onChangeText={(text) => change(index, text)}
            onKeyPress={(event) => keyPress(index, event.nativeEvent.key)}
          />
        </React.Fragment>
      ))}
    </View>
  );
};
