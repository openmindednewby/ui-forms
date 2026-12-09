import React from 'react';

import { StyleSheet } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import type { FormDensity } from '../ChoiceCards/FormDensity';
import { FormCheckbox, type CheckboxTextStyles } from '../FormCheckbox/FormCheckbox';

const ROW_PAD_PX = 6;
const COMPACT_ROW_PX = 44;
const COMPACT_HINT_PAD_PX = 6;
const COMPACT_LABEL_LINE_PX = 20.3;
const COMPACT_HINT_LINE_PX = 17.4;

const styles = StyleSheet.create({
  row: { marginBottom: 0, minHeight: MIN_TOUCH_TARGET_PX, paddingVertical: ROW_PAD_PX },
  compactRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: 0 },
  compactHintRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: COMPACT_HINT_PAD_PX },
  compactBareHintRow: { alignItems: 'center', marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: 0 },
  compactLabel: { lineHeight: COMPACT_LABEL_LINE_PX },
  compactHint: { lineHeight: COMPACT_HINT_LINE_PX, marginTop: 0 },
});

const COMPACT_TEXT: CheckboxTextStyles = { label: styles.compactLabel, hint: styles.compactHint };

const rowStyle = (density: FormDensity, hasHint: boolean, hintPadding: boolean): typeof styles.row => {
  if (density === 'regular') return styles.row;
  if (!hasHint) return styles.compactRow;
  return hintPadding ? styles.compactHintRow : styles.compactBareHintRow;
};

export interface CheckOptionProps {
  label: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
  accessibilityHint: string;
  testID: string;
  /** Short line under the label, e.g. what the option costs. */
  hint?: string;
  disabled?: boolean;
  /** `compact`: a one-line row is exactly 44 px; with a hint, 20.3 / 17.4 px lines and 6 px padding make a 49.7 px row. Default `regular`. */
  density?: FormDensity;
  /** Compact with a hint only: `false` drops the padding and centres the lines in the 44 px floor. Default `true`. */
  hintPadding?: boolean;
}

/** One option row in an OptionGroup: a touch-floor checkbox row with a label and an optional hint, no own margin. */
export const CheckOption = ({ label, checked, onToggle, accessibilityHint, testID, hint, disabled, density = 'regular', hintPadding = true }: CheckOptionProps): React.ReactElement => {
  const hasHint = hint !== undefined && hint !== '';
  return (
    <FormCheckbox
      accessibilityHint={accessibilityHint}
      containerStyle={rowStyle(density, hasHint, hintPadding)}
      disabled={disabled}
      hint={hint}
      label={label}
      testID={testID}
      textStyles={density === 'compact' && hasHint ? COMPACT_TEXT : undefined}
      value={checked}
      onValueChange={onToggle}
    />
  );
};
