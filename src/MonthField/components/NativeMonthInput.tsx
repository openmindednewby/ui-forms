import React, { useEffect, useState } from 'react';

import { useDatePickerConfig } from '../../DatePicker/hooks/useDatePickerConfig';
import { isUsableMonth } from '../../DatePicker/utils/isoMonth';
import { ThemedTextInput } from '../../ThemedTextInput/ThemedTextInput';

import type { MonthInputProps } from './MonthPickerInput';

export interface NativeMonthInputProps extends MonthInputProps {
  onTypedError: (message: string | undefined) => void;
}

/** The month box off the web: typed as `YYYY-MM`, passed on only when it is a real month inside the bounds. */
export function NativeMonthInput({ fieldProps, context, onTypedError }: NativeMonthInputProps): React.ReactElement {
  const { label, value, onChange, accessibilityHint, testID, placeholder, emptyChoice, min, max, disabled = false } = fieldProps;
  const { labels } = useDatePickerConfig();
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    setDraft(value);
    onTypedError(undefined);
  }, [value, onTypedError]);

  const isAllowed = (text: string): boolean => (text === '' ? emptyChoice !== undefined : isUsableMonth(text, { min, max }));
  const type = (text: string): void => {
    setDraft(text);
    if (!isAllowed(text)) return;
    onTypedError(undefined);
    onChange(text);
  };

  return (
    <ThemedTextInput
      accessibilityHint={accessibilityHint}
      accessibilityLabel={label}
      describedById={context.describedById}
      editable={!disabled}
      hasError={context.hasError}
      id={context.controlId}
      placeholder={emptyChoice ?? placeholder}
      testID={testID}
      value={draft}
      onBlur={() => { onTypedError(draft === value || isAllowed(draft) ? undefined : labels.invalidMonth); }}
      onChangeText={type}
    />
  );
}
