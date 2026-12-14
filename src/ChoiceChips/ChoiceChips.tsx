import React from 'react';

import { StyleSheet } from 'react-native';

import { ChipSelector } from '../ChipSelector';
import type { ChipOption, ChipVariant } from '../ChipSelector';

const styles = StyleSheet.create({
  hiddenLabel: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0 },
});

export interface ChoiceChipsProps<T> {
  label: string;
  options: Array<ChipOption<T>>;
  value: T;
  onChange: (value: T) => void;
  optionAccessibilityHint: string;
  testID: string;
  disabled?: boolean;
  variant?: ChipVariant;
  labelHidden?: boolean;
}

/** A single-pick row of touch-floor chips (outline by default, `variant` solid fills the pick) with radio semantics and arrow keys; `labelHidden` keeps the label for assistive tech only. */
export const ChoiceChips = <T extends string | number>({
  label,
  options,
  value,
  onChange,
  optionAccessibilityHint,
  testID,
  disabled,
  variant = 'outline',
  labelHidden = false,
}: ChoiceChipsProps<T>): React.ReactElement => (
  <ChipSelector
    chipTestIDPrefix={testID}
    disabled={disabled}
    label={label}
    labelStyle={labelHidden ? styles.hiddenLabel : undefined}
    optionAccessibilityHint={optionAccessibilityHint}
    options={options}
    singleSelectRole="radio"
    spacing="gap"
    testID={testID}
    value={value}
    variant={variant}
    onChange={onChange}
  />
);
