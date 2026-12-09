import React from 'react';

import { StyleSheet } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import type { FormDensity } from '../ChoiceCards/FormDensity';
import { FormCheckbox } from '../FormCheckbox/FormCheckbox';

const ROW_PAD_PX = 6;
const COMPACT_ROW_PX = 44;
const COMPACT_HINT_PAD_PX = 8;

const styles = StyleSheet.create({
  row: { marginBottom: 0, minHeight: MIN_TOUCH_TARGET_PX, paddingVertical: ROW_PAD_PX },
  compactRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: 0 },
  compactHintRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: COMPACT_HINT_PAD_PX },
});

const rowStyle = (density: FormDensity, hasHint: boolean): typeof styles.row => {
  if (density === 'regular') return styles.row;
  return hasHint ? styles.compactHintRow : styles.compactRow;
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
  /** `compact`: a one-line row is exactly 44 px; with a hint the row grows so the hint line sits inside it. Default `regular`. */
  density?: FormDensity;
}

/** One option row in an OptionGroup: a touch-floor checkbox row with a label and an optional hint, no own margin. */
export const CheckOption = ({ label, checked, onToggle, accessibilityHint, testID, hint, disabled, density = 'regular' }: CheckOptionProps): React.ReactElement => (
  <FormCheckbox
    accessibilityHint={accessibilityHint}
    containerStyle={rowStyle(density, hint !== undefined && hint !== '')}
    disabled={disabled}
    hint={hint}
    label={label}
    testID={testID}
    value={checked}
    onValueChange={onToggle}
  />
);
