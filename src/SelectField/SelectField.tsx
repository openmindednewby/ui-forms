import React from 'react';

import { Field } from '../Field/Field';
import { SelectControl } from '../SelectControl/SelectControl';
import { SelectValidationProvider } from '../SelectControl/selectValidation';

import type { ControlOption } from '../controls/controlTypes';
import type { FieldLabelVariant } from '../Field/labelVariants';

export interface SelectFieldProps {
  label: string;
  accessibilityHint: string;
  value: string;
  options: readonly ControlOption[];
  onChange: (value: string) => void;
  testID: string;
  labelVariant?: FieldLabelVariant;
  /** Locks the control: dimmed, announced as disabled, no menu, no keyboard change. */
  disabled?: boolean;
  /** Marks the label with the star of a required field. */
  required?: boolean;
  /** PRE-LOCALIZED help line under the control. */
  hint?: string;
  /** PRE-LOCALIZED message under the control; the control's border turns to the theme's error colour. */
  error?: string;
}

export const SelectField = ({
  label,
  accessibilityHint,
  value,
  options,
  onChange,
  testID,
  labelVariant,
  disabled = false,
  required = false,
  hint,
  error,
}: SelectFieldProps): React.ReactElement => {
  const selected = options.find((option) => option.value === value)?.label ?? '';
  return (
    <Field error={error} hint={hint} label={label} labelVariant={labelVariant} required={required}>
      {({ labelId, describedById, hasError }) => (
        <SelectValidationProvider value={{ hasError, describedById }}>
          <SelectControl
            accessibilityHint={accessibilityHint}
            accessibilityLabel={`${label}: ${selected}`}
            disabled={disabled}
            labelledById={labelId}
            options={options}
            testID={testID}
            value={value}
            onChange={onChange}
          />
        </SelectValidationProvider>
      )}
    </Field>
  );
};
