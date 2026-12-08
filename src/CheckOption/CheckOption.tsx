import React from 'react';

import { StyleSheet } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import { FormCheckbox } from '../FormCheckbox/FormCheckbox';

const ROW_PAD_PX = 6;

const styles = StyleSheet.create({
  row: { marginBottom: 0, minHeight: MIN_TOUCH_TARGET_PX, paddingVertical: ROW_PAD_PX },
});

export interface CheckOptionProps {
  label: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
  accessibilityHint: string;
  testID: string;
  /** Short line under the label, e.g. what the option costs. */
  hint?: string;
  disabled?: boolean;
}

/** One option row in an OptionGroup: a touch-floor checkbox row with a label and an optional hint, no own margin. */
export const CheckOption = ({ label, checked, onToggle, accessibilityHint, testID, hint, disabled }: CheckOptionProps): React.ReactElement => (
  <FormCheckbox
    accessibilityHint={accessibilityHint}
    containerStyle={styles.row}
    disabled={disabled}
    hint={hint}
    label={label}
    testID={testID}
    value={checked}
    onValueChange={onToggle}
  />
);
