import React, { useState } from 'react';

import { Platform } from 'react-native';

import { Field } from '../Field/Field';
import { MonthPickerInput } from './components/MonthPickerInput';
import { NativeMonthInput } from './components/NativeMonthInput';

import type { MonthFieldProps } from './types';

const IS_WEB = Platform.OS === 'web';

/** A labelled month: takes and emits `YYYY-MM`, empty is `''`; `DatePickerProvider` gives its texts and locale. */
export function MonthField(props: MonthFieldProps): React.ReactElement {
  const { label, hint, error } = props;
  const [typedError, setTypedError] = useState<string | undefined>(undefined);
  return (
    <Field error={error ?? typedError} hint={hint} label={label}>
      {(context) => (IS_WEB
        ? <MonthPickerInput context={context} fieldProps={props} />
        : <NativeMonthInput context={context} fieldProps={props} onTypedError={setTypedError} />)}
    </Field>
  );
}
