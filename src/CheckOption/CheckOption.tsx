import React from 'react';

import { StyleSheet } from 'react-native';

import { MIN_TOUCH_TARGET_PX } from '@dloizides/a11y';

import type { FormDensity } from '../ChoiceCards/FormDensity';
import { FormCheckbox } from '../FormCheckbox/FormCheckbox';

const ROW_PAD_PX = 6;
const COMPACT_ROW_PX = 44;

const styles = StyleSheet.create({
  row: { marginBottom: 0, minHeight: MIN_TOUCH_TARGET_PX, paddingVertical: ROW_PAD_PX },
  compactRow: { marginBottom: 0, minHeight: COMPACT_ROW_PX, paddingVertical: 0 },
});

const ROW_STYLE: Record<FormDensity, typeof styles.row> = { regular: styles.row, compact: styles.compactRow };

export interface CheckOptionProps {
  label: string;
  checked: boolean;
  onToggle: (checked: boolean) => void;
  accessibilityHint: string;
  testID: string;
  /** Short line under the label, e.g. what the option costs. */
  hint?: string;
  disabled?: boolean;
  /** `compact` drops the row padding so a one-line row is exactly 44 px; default `regular`. */
  density?: FormDensity;
}

/** One option row in an OptionGroup: a touch-floor checkbox row with a label and an optional hint, no own margin. */
export const CheckOption = ({ label, checked, onToggle, accessibilityHint, testID, hint, disabled, density = 'regular' }: CheckOptionProps): React.ReactElement => (
  <FormCheckbox
    accessibilityHint={accessibilityHint}
    containerStyle={ROW_STYLE[density]}
    disabled={disabled}
    hint={hint}
    label={label}
    testID={testID}
    value={checked}
    onValueChange={onToggle}
  />
);
