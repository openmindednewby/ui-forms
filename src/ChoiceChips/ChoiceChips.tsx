import React from 'react';

import { ChipSelector } from '../ChipSelector';
import type { ChipOption } from '../ChipSelector';

export interface ChoiceChipsProps<T> {
  label: string;
  options: Array<ChipOption<T>>;
  value: T;
  onChange: (value: T) => void;
  optionAccessibilityHint: string;
  testID: string;
  disabled?: boolean;
}

/** A single-pick row of touch-floor outline chips with radio semantics and arrow keys; the picked chip shows a tick. */
export const ChoiceChips = <T extends string | number>({
  label,
  options,
  value,
  onChange,
  optionAccessibilityHint,
  testID,
  disabled,
}: ChoiceChipsProps<T>): React.ReactElement => (
  <ChipSelector
    chipTestIDPrefix={testID}
    disabled={disabled}
    label={label}
    optionAccessibilityHint={optionAccessibilityHint}
    options={options}
    singleSelectRole="radio"
    spacing="gap"
    testID={testID}
    value={value}
    variant="outline"
    onChange={onChange}
  />
);
