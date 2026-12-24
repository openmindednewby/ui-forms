import React, { useCallback } from 'react';

import { ThemedTextInput } from '../ThemedTextInput/ThemedTextInput';
import { moneyFieldStyles as s } from './moneyFieldStyles';
import { draftMoney, settleMoney } from './moneyText';

const DEFAULT_PLACES = 2;

export interface MoneyFieldProps {
  value: string;
  onChange: (value: string) => void;
  accessibilityLabel: string;
  accessibilityHint: string;
  testID: string;
  places?: number;
  placeholder?: string;
  hasError?: boolean;
  editable?: boolean;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
}

/** A decimal money box: keeps the amount as a string, never a float, 2 or 4 fraction places. */
export function MoneyField({ value, onChange, places = DEFAULT_PLACES, onBlur, ...rest }: MoneyFieldProps): React.ReactElement {
  const onChangeText = useCallback((text: string) => onChange(draftMoney(text, places)), [onChange, places]);

  const onLeave = useCallback(() => {
    const settled = settleMoney(value, places);
    if (settled !== value) {onChange(settled);}
    onBlur?.();
  }, [value, places, onChange, onBlur]);

  return (
    <ThemedTextInput
      {...rest}
      autoComplete="off"
      autoCorrect={false}
      inputMode="decimal"
      keyboardType="decimal-pad"
      style={s.amount}
      value={value}
      onBlur={onLeave}
      onChangeText={onChangeText}
    />
  );
}
